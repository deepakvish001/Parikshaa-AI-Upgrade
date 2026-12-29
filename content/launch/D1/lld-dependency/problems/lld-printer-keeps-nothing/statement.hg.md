**`Printer` class likho**, jo document ko sirf print karte waqt istemal kare, aur baad mein uska kuch bhi apne paas na rakhe.

`Document` interface diya hua hai. Usme do methods hain: `title()` uska title deta hai, aur `lineCount()` batata hai abhi usme kitni lines hain.

- `Printer(linesPerSheet)`: aisa printer jo ek sheet par itni lines daalta hai. Abhi tak usne koi sheet use nahi ki.
- `printDocument(document)` document ko jaisa wo abhi hai waisa print karta hai aur batata hai kitni sheets lagi. Aakhri sheet aadhi bhari ho sakti hai. `0` lines wale document mein `0` sheets lagti hain, par wo bhi print hua gina jaata hai.
- `sheetsUsed()` is printer ke saare prints ki sheets ka jod deta hai. Ek hi document do baar print hua to do baar ginta hai.
- `lastTitle()` wo title deta hai jo aakhri printed document ka **print hote waqt** tha, ya `-` jab kuch print nahi hua.

Document tumhari class ke aas paas ke program ka hai. Print ke baad program usme aur lines likh sakta hai, use khaali kar sakta hai ya naya title de sakta hai. Printer jo kar chuka hai wo isse nahi badalta. Printer document ko kabhi nahi badalta.

Do printers kaam par hain, aur har ek sirf apni sheets ginta hai.

Python mein methods ke naam `print_document`, `sheets_used`, `last_title` aur `line_count` hain.
