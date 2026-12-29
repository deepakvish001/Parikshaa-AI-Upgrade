#include <bits/stdc++.h>
using namespace std;

struct Canvas {
    virtual ~Canvas() = default;
    virtual void title(const string& text) = 0;
    virtual void mark(const string& label, long long size) = 0;
    virtual string finish() const = 0;
};

struct Chart {
    virtual ~Chart() = default;
    virtual void add(const string& label, long long value) = 0;
    virtual void drawOn(Canvas& canvas) const = 0;
};

struct Format {
    virtual ~Format() = default;
    virtual unique_ptr<Canvas> newCanvas() const = 0;
};

class BarChart : public Chart {
    string name;
    vector<pair<string, long long>> rows;

public:
    explicit BarChart(string title) : name(move(title)) {}
    void add(const string& label, long long value) override { rows.push_back({label, value}); }
    void drawOn(Canvas& canvas) const override {
        canvas.title(name);
        for (const auto& [label, value] : rows) canvas.mark(label, value);
    }
};

class ShareChart : public Chart {
    string name;
    vector<pair<string, long long>> rows;

public:
    explicit ShareChart(string title) : name(move(title)) {}
    void add(const string& label, long long value) override { rows.push_back({label, value}); }
    void drawOn(Canvas& canvas) const override {
        long long total = 0;
        for (const auto& row : rows) total += row.second;
        canvas.title(name);
        for (const auto& [label, value] : rows) canvas.mark(label, total == 0 ? 0 : value * 100 / total);
    }
};

class LineCanvas : public Canvas {
    string head, marks;

public:
    void title(const string& text) override { head = text; }
    void mark(const string& label, long long size) override {
        marks += (marks.empty() ? "" : ",") + label + "=" + to_string(size);
    }
    string finish() const override { return head + ":" + marks; }
};

class CsvCanvas : public Canvas {
    string cells;

public:
    void title(const string& text) override { cells = text; }
    void mark(const string& label, long long size) override { cells += ";" + label + ";" + to_string(size); }
    string finish() const override { return cells; }
};

class LineFormat : public Format {
public:
    unique_ptr<Canvas> newCanvas() const override { return make_unique<LineCanvas>(); }
};

class CsvFormat : public Format {
public:
    unique_ptr<Canvas> newCanvas() const override { return make_unique<CsvCanvas>(); }
};

class Exporter {
    map<string, shared_ptr<Chart>> charts;
    vector<pair<string, shared_ptr<Format>>> formats; // in the order of adding

    const Format* findFormat(const string& name) const {
        for (const auto& each : formats) if (each.first == name) return each.second.get();
        return nullptr;
    }

public:
    bool addChart(const string& name, shared_ptr<Chart> chart) { return charts.emplace(name, move(chart)).second; }
    bool addFormat(const string& name, shared_ptr<Format> format) {
        if (findFormat(name)) return false;
        formats.push_back({name, move(format)});
        return true;
    }
    string exportOne(const string& chartName, const string& formatName) const {
        auto chart = charts.find(chartName);
        const Format* format = findFormat(formatName);
        if (chart == charts.end() || format == nullptr) return "unknown";
        unique_ptr<Canvas> canvas = format->newCanvas();
        chart->second->drawOn(*canvas);
        return canvas->finish();
    }
    vector<string> exportAll(const string& chartName) const {
        vector<string> texts;
        if (!charts.count(chartName)) return texts;
        for (const auto& each : formats) texts.push_back(exportOne(chartName, each.first));
        return texts;
    }
};

// ---- The program around your classes. ----
class RunningChart : public Chart {
    string name;
    vector<pair<string, long long>> rows;

public:
    explicit RunningChart(string title) : name(move(title)) {}
    void add(const string& label, long long value) override { rows.push_back({label, value}); }
    void drawOn(Canvas& canvas) const override {
        canvas.title(name);
        long long sum = 0;
        for (const auto& row : rows) canvas.mark(row.first, sum += row.second);
    }
};

class TagCanvas : public Canvas {
    string all;

public:
    void title(const string& text) override { all += "<" + text + ">"; }
    void mark(const string& label, long long size) override { all += "[" + label + "|" + to_string(size) + "]"; }
    string finish() const override { return all; }
};

class PeakCanvas : public Canvas {
    string head, best;
    long long most = -1;

public:
    void title(const string& text) override { head = text; }
    void mark(const string& label, long long size) override {
        if (size > most) { most = size; best = label; }
    }
    string finish() const override { return head + "^" + best; }
};

template <class C>
class FormatOf : public Format {
public:
    unique_ptr<Canvas> newCanvas() const override { return make_unique<C>(); }
};

int main() {
    int q;
    cin >> q;
    Exporter exporter;
    map<string, shared_ptr<Chart>> charts;
    while (q--) {
        string command, name, word;
        cin >> command >> name;
        if (command == "bar" || command == "share" || command == "running") {
            cin >> word;
            shared_ptr<Chart> chart;
            if (command == "bar") chart = make_shared<BarChart>(word);
            else if (command == "share") chart = make_shared<ShareChart>(word);
            else chart = make_shared<RunningChart>(word);
            charts.emplace(name, chart);
            cout << (exporter.addChart(name, chart) ? "yes" : "no") << "\n";
        } else if (command == "row") {
            long long value;
            cin >> word >> value;
            charts[name]->add(word, value);
        } else if (command == "export") {
            cin >> word;
            cout << exporter.exportOne(name, word) << "\n";
        } else if (command == "all") {
            string row;
            for (const string& text : exporter.exportAll(name)) row += (row.empty() ? "" : " ") + text;
            cout << (row.empty() ? "-" : row) << "\n";
        } else {
            shared_ptr<Format> format;
            if (command == "line") format = make_shared<LineFormat>();
            else if (command == "csv") format = make_shared<CsvFormat>();
            else if (command == "tag") format = make_shared<FormatOf<TagCanvas>>();
            else format = make_shared<FormatOf<PeakCanvas>>();
            cout << (exporter.addFormat(name, format) ? "yes" : "no") << "\n";
        }
    }
}
