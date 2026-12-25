## Samasya

**Function ko kaise wrap karein ki uski aakhri call bilkul waise hi dobara chal sake?**

```text
Input             Output
ravi meena        ravi gate 1 1
3                 ravi gate 2 1
call 0 A 1 gate   NOTHING
again 0 B
again 1 A
```

Recorder 0 A aur ek word wali list save karta hai. Repeat `roll` ko phir chalata hai, isliye missing stamp clock se dobara bharta hai. Recorder 1 mein kuch save nahi hai.

## Samasya samjho

- Repeat ek nayi call hai: defaults phir chalte hain aur actor ka abhi wala naam padha jaata hai.
- Arguments ki ginti `fn` ko dikhti hai, isliye wo badalni nahi chahiye.

> **Note:** `remember` ki har call ko apni saved call chahiye.

## Hal tak pahuncho

### Example 1: rename ke baad repeat

Ek baar wrap karo. `A.r0("run", 4)` A aur `["run", 4]` save karta hai, phir A ka naam aur `run 4 2` print hota hai. A ka naam kiran rakho aur B se `again` call karao: saved owner abhi bhi A hai, list mein abhi bhi do items hain, to line `kiran run 4 2` hai.

**Kyun ye example?** ye alag karta hai ki kya save hua, object aur arguments, aur kya dobara padha jaata hai.

### Brute force

Har call ek history array mein rakho aur uski aakhri entry dohrao. Jawab wahi hai, par memory bekaar mein `q` ke saath badhti hai, kyunki sirf sabse nayi entry kaam aati hai.

### Optimal

`remember` ke andar do variables banao: owner aur argument list. `wrapped` normal function hona chahiye, taaki uska `this` dot se pehle wala object ho; rest parameter arguments ko theek waise rakhta hai, aur `apply` dono aage bhejta hai. `again` ek arrow hai jo saved jodi par `fn` apply karta hai aur pehle dekhta hai ki kuch save hua ya nahi. Har operation ka time arguments ki ginti jitna hai, aur memory har recorder ki ek call.

## Code likho

Input padho, `remember` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * k) hai aur extra space O(k) hai.

Aam galti: result save karna, jisse clock aur naam purane reh jaate hain, ya fixed parameters likhna, jisse `fn` wo arguments ginta hai jo kabhi pass hi nahi hue.

**Call aage bhejni ho to `this` aur saare arguments rakho, aur kuch nahi.**
