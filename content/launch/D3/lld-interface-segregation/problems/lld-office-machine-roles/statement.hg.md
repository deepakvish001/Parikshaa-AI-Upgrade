**`SimplePrinter`, `CopyMachine` aur `OfficeMachine` classes dobara likho**, taaki har ek ke paas sirf us kaam ke methods hon jo wo sach mein kar sakti hai.

Aaj ek hi chauda interface hai, `Machine`: print, scan aur fax. `SimplePrinter` sirf print kar sakta hai, phir bhi wo ek khaali scan aur ek khaali fax lekar ghoomta hai. Isliye sab maante hain ki wo teeno kar sakta hai.

Teen chhote interface diye hue hain, har ek mein ek method. Sab ek text return karte hain:

- `CanPrint` mein `printPage(page)` hai: return karta hai `<name> printed <page>`.
- `CanScan` mein `scanPage(page)` hai: return karta hai `<name> scan <k> <page>`. Yahan `k` is machine ke pehle scan ke liye 1 hai, phir 2, 3 aur aage. Har machine apne scan khud ginti hai.
- `CanFax` mein `faxPage(page, number)` hai: return karta hai `<name> sent <page> to <number>`.

Teeno classes, har ek apne `name` se banti hai:

- `SimplePrinter(name)` print karta hai, aur kuch nahi.
- `CopyMachine(name)` print aur scan karti hai, par fax nahi. Ye nayi hai: ise likho.
- `OfficeMachine(name)` print, scan aur fax karti hai.

Program har machine se poochta hai ki **teeno mein se kaun se interface uske paas hain**. JavaScript mein interface nahi hote, wahan wo dekhta hai ki method hai ya nahi. Khaali method, ya error dene wala method, "kar sakta hai" gina jaata hai aur galat hai.

`Machine` ko tum hata sakte ho. Python mein methods `print_page`, `scan_page` aur `fax_page` hain.
