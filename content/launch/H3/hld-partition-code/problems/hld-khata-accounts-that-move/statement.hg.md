**Ek class `Ring` likho jo kirana khata accounts ko ek circle par khade servers par rakhe, aur server ke aane ya jaane par list de ki kaunse accounts hilte hain aur kiske paas jaate hain.**

Circle me positions `0` se `size - 1` tak hain; `size - 1` ke baad phir `0` aata hai. Program me `spot(text, size)` pehle se hai, yaani text ki position. Wo `h = 0` se shuru karta hai, aur har character `c` ke liye, left se right, `h = (h + ord(c)) ** 3 % size` karta hai. Python ka `hash()` kabhi use mat karo.

Circle ke har server ke `points` points hain. 2 points wala server `neem` `1#neem` aur `2#neem` ki positions par khada hai.

**Account ka owner:** `spot(key, size)` se shuru karo aur aage badho, `size - 1` ke baad `0` par, pehle point tak; theek shuru ki position par pada point bhi gina jaata hai. Us point ka server owner hai. Ek position par kai servers ke points ho sakte hain. Tab jo servers abhi circle par hain, unme se alphabetical order me pehla naam us point ka owner hai.

Program ek khaali `Ring(size, points)` banata hai aur ye call karta hai:

- `join(name)`: server apne saare points ke saath circle par aata hai.
- `leave(name)`: server apne saare points ke saath chala jaata hai. Wo baad me phir join kar sakta hai.
- `put(key)`: account rakho aur uske owner ka naam lautao. Rakhi hui key dobara nahi rakhi jaati; uske owner ka naam phir se lautao.

`join` aur `leave` tuples `(key, old, new)` ki list lautate hain: har rakha hua account jiska owner badla hai, pehle aur baad ke owner ke saath, keys ke alphabetical order me. Jis account ka owner wahi hai wo list me nahi hota.

**Java, C++ aur JavaScript me.**

- Java aur C++: `join` aur `leave` `Move` ki list lautate hain, jiske `key`, `from` aur `to` wahi hain jo tuple `(key, old, new)` me hain.
- JavaScript: `join` aur `leave` ek array lautate hain, jiska har item array `[key, old, new]` hai.
- `ord(c)` character ka code hai: Java aur C++ me khud `char` number ki tarah, JavaScript me `c.charCodeAt(0)`.
