School library books ki copies udhaar deti hai. Jis pupil ko aisa title chahiye jiski koi copy free nahi, wo us title ki line mein wait karta hai. Har pupil ke paas **3 jagah** hain: har li hui copy aur har wait ek jagah leta hai.

**Class `Desk` likho** jisme ye methods hon:

- `String copy(String title)` nayi copy aati hai. Koi wait kar raha ho to line ke pehle ko milti hai: uska naam do. Warna copy free rehti hai: `shelf` do.
- `String borrow(String member, String title)` `no` deta hai agar member title pehle se rakhta ya wait karta hai, ya uski jagah khatam hai. Warna free copy dekar `got`, ya member ko line ke ant mein rakhkar `wait`.
- `String giveBack(String member, String title)` `no` deta hai agar member ke paas title nahi. Warna copy `copy` jaisi aage jaati hai.
- `boolean cancel(String member, String title)` member ko line se nikaalta hai, wait na kar raha ho to `false`.
- `List<String> books(String member)` paas ke titles, alphabetical order mein. List baad mein nahi badalni chahiye.
- `int waiting(String title)` line ki lambai.
- `String first(String title)` line ka pehla naam, ya `-`.
