**Abstract class `Report` aur uske do bachche `SalesReport` aur `AbsentReport` likho**, taaki har report ka frame ek jaisa ho aur body apni.

`Report` mein teen methods hain. `title()` ek text deta hai aur `body()` texts ki list; dono abstract hain, har bachcha unhe likhta hai. `render()` ek hi baar likha jaata hai, `Report` mein, aur lines ki list deta hai:

- pehle `== title ==`
- phir body ki lines apne number ke saath: `1. first`, `2. second` aur aage bhi; body khaali ho to sirf ek line `nothing to report`
- ant mein `-- k lines --`, jahan `k` body ki lines ki ginti hai, khaali ho to `0` (`-- 1 lines --` bhi)

**Ek `render()` mein `body()` theek ek baar call hota hai**, aur har `render()` use naye sire se maangta hai.

- `SalesReport()` ka title `sales` hai. `addSale(item, amount)` ek bikri likhta hai. Body mein har item ki ek line `item sum` hai, us kram mein jisme items pehli baar bike.
- `AbsentReport(names)` ka title `absent` hai. `present(name)` likhta hai ki koi aa gaya; jo naam list mein nahi hai, ya dobara aaye, usse kuch nahi badalta. Body mein wo naam hain jo nahi aaye, list ke kram mein. List caller ki hai, jo use baad mein badal sakta hai; report ko pata nahi chalna chahiye.

Tumhari classes ke aas paas ke program ka apna ek bachcha hai, `VisitsReport`, aur wo uspar bhi `render()` call karta hai.

Python mein method ka naam `add_sale` hai.
