**Shabd** wo tukda hai jisme space nahi. C++ ise `cin >> w;` se `string` me padhta hai; Java `in.next()` se. Input `Kiran 12` ke liye shabd `Kiran` hai aur reader space par ruk jaata hai.

**Poori line** me spaces ho sakte hain, jaise pata `Plot 12, MG Road`. Ise shabd ki tarah padhne se sirf `Plot` milega. Poori line padhne ke liye:

- C++: `getline(cin, s);` line ke ant tak padhta hai, spaces samet.
- Java: `in.nextLine()` yahi karta hai.

**Jaal: number ke baad line.** `cin >> gate;` `3` padhta hai aur us line ko khatam karne wale newline se **pehle** ruk jaata hai. Uske turant baad `getline` usi line ka bacha hissa padhta hai, jo khaali hai. Khaali string milti hai aur asli line abhi intezaar kar rahi hoti hai. C++ me hal hai `getline(cin >> ws, s);`: `ws` pehle newline (aur koi bhi spaces) chhod deta hai. Hamara Java `In` dabba ye aapke liye sambhalta hai: number ke baad `nextLine()` agli line deta hai. Udaharan 5 ise kadam-kadam dikhata hai.
