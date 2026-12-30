**Ek class `Workers` likho jo tay kare ki temple ki site ke kaunse pages ko worker mile, taaki ek dheemi service saare workers na le jaaye.**

Page ko khatam hone tak ek worker chahiye, aur wo ek service ko call karta hai: jaise `darshan`, `rooms` ya `prasad`. Har service ke ye numbers hain:

- `keep`: itne workers uske liye taiyaar rakhe jaate hain;
- `most`: uske zyada se zyada itne pages ek saath chalte hain;
- `line`: uske zyada se zyada itne pages wait karte hain.

Program ek `Workers(total, services)` banata hai, jahan `services` ek dict hai: naam se tuple `(keep, most, line)` tak. Saare `keep` ka jod zyada se zyada `total` hai.

**Page shuru ho sakta hai** jab ye dono baatein sach hon:

- uski service ke `most` se kam pages chal rahe hain;
- uske shuru hone ke baad bhi itne workers khaali hain ki **saari** services ek saath apne `keep` chalte pages tak pahunch sakein; is page ko bhi chalta hua gino.

Ye methods likho:

- `arrive(page, service)`: page shuru ho sakta hai to wo chalta hai, chahe doosre wait kar rahe hon: `"run"` lautao. Nahi, aur uski service ke `line` se kam pages wait kar rahe hain, to wo wait karta hai: `"wait"` lautao. Warna `"refused"` lautao aur use bhool jaao.
- `finish(page)`: ek chalta page khatam hota hai aur uska worker khaali hai. **Saare** wait karte pages dekho. **Unme se jo abhi shuru ho sakte hain**, unme sabse pehle aaya page lo. Wo chalta hai: uska naam lautao. Koi na ho to `None` lautao. Ek se zyada page kabhi shuru mat karo.
- `leave(page)`: wait karta page user ne band kar diya. Use hatao, kuch mat lautao. Koi page shuru nahi hota.

**Java, C++ aur JavaScript me.**

- `services` ek map hai, jisme naam se ek object milta hai, aur object me `keep`, `most` aur `line` hain: Java (`s.keep()` se padhte hain) aur C++ me ye `Service` hai, JavaScript me `Map` ke andar `{ keep, most, line }`.
- `None` ki jagah `finish` Java aur JavaScript me `null` lautata hai. C++ me wo `optional<string>` lautata hai, aur `None` ki jagah `nullopt` hai.
