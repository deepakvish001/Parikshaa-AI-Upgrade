#include <bits/stdc++.h>
using namespace std;

class Photo {
    string text_;

public:
    explicit Photo(string caption) : text_(move(caption)) {}
    string caption() const { return text_; }
    void setCaption(string text) { text_ = move(text); }
};

class Album {
    vector<shared_ptr<Photo>> photos;
    map<shared_ptr<Photo>, string> notes;
    shared_ptr<Photo> chosen;

    bool has(const shared_ptr<Photo>& photo) const { return find(photos.begin(), photos.end(), photo) != photos.end(); }

public:
    bool add(shared_ptr<Photo> photo) {
        if (has(photo)) return false;
        photos.push_back(move(photo));
        return true;
    }
    bool remove(shared_ptr<Photo> photo) {
        if (!has(photo)) return false;
        photos.erase(find(photos.begin(), photos.end(), photo));
        notes.erase(photo);
        if (chosen == photo) chosen = nullptr;
        return true;
    }
    bool setNote(shared_ptr<Photo> photo, string text) {
        if (!has(photo)) return false;
        notes[photo] = move(text);
        return true;
    }
    vector<string> captions() const {
        vector<string> texts;
        for (const auto& photo : photos) {
            auto note = notes.find(photo);
            texts.push_back(note == notes.end() ? photo->caption() : note->second);
        }
        return texts;
    }
    bool setCover(shared_ptr<Photo> photo) {
        if (!has(photo)) return false;
        chosen = move(photo);
        return true;
    }
    shared_ptr<Photo> cover() const { return !chosen && !photos.empty() ? photos[0] : chosen; }
    Album copy() const { return *this; }  // copies the lists; the pointers still point to the same photos
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Photo>> photos;
    map<string, Album> albums;
    while (q--) {
        string name, a, b, text;
        cin >> name >> a;
        bool pair = name == "add" || name == "remove" || name == "cover" || name == "note";
        if (pair || name == "photo" || name == "caption" || name == "copy") cin >> b;
        if (name == "note") cin >> text;
        if (name == "photo") {
            if (photos.count(a)) cout << "taken\n";
            else photos[a] = make_shared<Photo>(b);
        } else if (name == "album") {
            if (albums.count(a)) cout << "taken\n";
            else albums[a] = Album();
        } else if (name == "caption") {
            if (!photos.count(a)) cout << "unknown\n";
            else photos[a]->setCaption(b);
        } else if (!albums.count(a) || (pair && !photos.count(b))) {
            cout << "unknown\n";
        } else if (pair) {
            Album& album = albums[a];
            bool done = name == "add"      ? album.add(photos[b])
                        : name == "remove" ? album.remove(photos[b])
                        : name == "cover"  ? album.setCover(photos[b])
                                           : album.setNote(photos[b], text);
            cout << (done ? "yes\n" : "no\n");
        } else if (name == "show") {
            vector<string> texts = albums[a].captions();
            if (texts.empty()) cout << "-";
            for (size_t i = 0; i < texts.size(); i++) cout << (i ? " " : "") << texts[i];
            cout << "\n";
        } else if (name == "front") {
            shared_ptr<Photo> front = albums[a].cover();
            string line = front ? "stranger" : "nothing";
            for (const auto& p : photos)
                if (p.second == front) line = p.first;
            cout << line << "\n";
        } else if (name == "copy") {
            if (albums.count(b)) cout << "taken\n";
            else albums[b] = albums[a].copy();
        } else {
            albums.erase(a);
        }
    }
}
