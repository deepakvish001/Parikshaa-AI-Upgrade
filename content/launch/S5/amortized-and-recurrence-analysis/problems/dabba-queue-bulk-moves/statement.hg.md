Do stacks, **A** aur **B**, me rakhi queue chalao, jab dabbe bade batches me aate-jaate hain.

- Naye dabbe **A ke upar** jaate hain, aur dabba **B ke upar** se diya jaata hai.
- Jab dabba chahiye aur **B khaali** ho, to pehle A ka **har** dabba, upar wala pehle, B par le jao. Har dabba le jaana **1 move** hai. Jab tak B me dabbe hain, A ko nahi chhoote.

Dabbe aane ke order me `1, 2, 3, ...` numbered hain. Commands:

- `+ k`: `k` naye dabbe aate hain, ek ke baad ek;
- `- k`: `k` sabse purane dabbe diye jaate hain, ek ke baad ek. Kam se kam `k` hamesha wait me hote hain;
- `?`: sabse purane waiting dabbe ka number poochha jaata hai. Wo B ke upar hona chahiye, to B khaali ho to pehle A se le jao (wo moves ginte hain). Koi dabba wait me na ho to jawab `EMPTY` hai aur kuch move nahi hota.

**Har `?` ke liye sabse purane waiting dabbe ka number ya `EMPTY` print karo. Aakhri command ke baad do numbers print karo: kul moves, aur kisi ek command me hue sabse zyada moves.**

Functions `addDabbas(k)`, `removeDabbas(k)` aur `peekOldest()` likho (Python aur C me: `add_dabbas`, `remove_dabbas`, `peek_oldest`). Koi dabba wait me na ho to `peekOldest()` `-1` lautata hai.

`k` `10^9` ho sakta hai, to ek-ek dabba move karna bahut dheema hai: bas ye jaanna hai ki har stack me **kitne** hain. Totals `2^31` se aage ja sakte hain: 64-bit integers use karo.
