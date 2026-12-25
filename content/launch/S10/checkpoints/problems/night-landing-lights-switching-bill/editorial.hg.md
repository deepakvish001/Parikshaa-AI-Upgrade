## Samasya

**Ek raat ki har landing ke liye runway lamps on rakhne ka sabse sasta tareeka nikalo.**

```text
Input               Output
3 30 20             130
20:30 21:00 22:40
```

Sample 1 me doosra plane pehle ke theek baad hai, aur teesre se pehle ke 70 andhere minute 20 ke naye switch-on se mehenge hain.

## Samasya samjho

- Ek landing ko d minute lamps chahiye, aur alag planes ki zaroorat overlap ho sakti hai.
- Midnight ke baad wale times usi raat ke hain aur baad me aate hain.
- Bina plane ke on rehna allowed hai aur kabhi kabhi sasta bhi.

> **Note:** Planes ke zaroori minute har plan me pay hote hain. Sirf andhere gaps ko do tareekon se pay kar sakte ho.

## Hal tak pahuncho

### Example 1: midnight ke dono taraf ek ek plane

d = 10, w = 3, aur planes `00:05` aur `23:50` par lo. 18:00 se gino to wo 365 aur 350 hain, sort karke: 350, 365. Pehla plane 3 + 10 = 13 ka. Agla 15 minute baad shuru hota hai: 10 naye zaroori minute, aur 5 ka andhera gap jiska kharch min(5, 3) = 3 hai. Total 26.

**Kyun ye example?** Ye midnight paar karta hai, isliye galat ghadi alag order deti hai, aur iska gap andhera chhodna sasta hai.

### Brute force

Har zaroori minute mark karo aur raat ko ek ek minute do states, on aur off, ke saath chalo. Ye sahi hai, par zaroorat se zyada code hai.

### Optimal

Har time ko 18:00 ke baad ke minutes me badlo aur sort karo. Pehle plane ke liye bill w + d se shuru karo. Har agle plane ke liye step, pichhle se doori hai. Wo min(step, d) naye zaroori minute jodta hai. Agar step d se bada hai, to step - d minute ka andhera gap hai, aur us gap aur w me se chhota jodo. Har gap alag hai, isliye har baar chhota chunna best hai.

## Code likho

Input padho, `cheapestNight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-landing-lights-switching-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: clock strings ko jaisa hai waisa sort karna, jisse 00:05 23:50 se pehle aa jaata hai.

**Pehle ghadi theek karo, phir har gap ka faisla alag se lo.**
