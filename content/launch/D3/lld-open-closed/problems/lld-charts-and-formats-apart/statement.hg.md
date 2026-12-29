**Charts `BarChart` aur `ShareChart`, formats `LineFormat` aur `CsvFormat`, aur `Exporter` likho**, taaki har chart har format mein likha ja sake, tab bhi jab dono mein se ek naya ho.

Starter mein har chart khud ko dono formats mein likhta hai, aur `Exporter` dono ki class poochkar method chunta hai. Naye chart ya naye format ki wahan jagah nahi hai.

Teen interfaces diye hue hain:

- `Canvas`: `title(text)` ek baar aur sabse pehle call hota hai, phir har mark ke liye order mein `mark(label, size)`, aur aakhir mein `finish()` taiyaar text deta hai.
- `Chart`: `add(label, value)` ek row jodta hai. `drawOn(canvas)` pehle `title` aur phir har row ke liye `mark` call karta hai, judne ke order mein. Wo `finish` call nahi karta.
- `Format`: `newCanvas()` ek naya, khaali canvas deta hai.

Tumhari classes:

- `BarChart(title)`: mark ka size uski row ki value hai.
- `ShareChart(title)`: size saari values ke jod mein row ka hissa hai, percent mein, `value * 100 / sum`, neeche round karke. Jod `0` ho to har size `0` hai.
- `LineFormat()`: iska canvas `sales:a=3,b=4` deta hai, aur bina marks ke `sales:`.
- `CsvFormat()`: iska canvas `sales;a;3;b;4` deta hai, aur bina marks ke `sales`.
- `Exporter()` khaali shuru hota hai:
  - `addChart(name, chart)` aur `addFormat(name, format)` true dete hain. Is naam ka chart (ya format) pehle se ho to kuch nahi badalta aur false dete hain. Ek chart aur ek format ka naam same ho sakta hai.
  - `export(chartName, formatName)` chart ko is format mein deta hai, ya `unknown` jab dono mein se koi ek na ho.
  - `exportAll(chartName)` ek list deta hai: chart har format mein, usi order mein jisme formats jude. Anjaan chart ke liye list khaali hai.

Chart exporter ko dene ke baad bhi rows jud sakti hain, aur export us waqt ki rows dikhata hai. Do labels same ho sakte hain; dono rows rehti hain.

Tumhari classes ke aas paas ke program ke paas apna ek chart aur apne do formats hain. Python mein methods ke naam `draw_on`, `new_canvas`, `add_chart`, `add_format` aur `export_all` hain. C++ mein `export` reserved word hai, isliye wahan method ka naam `exportOne` hai.
