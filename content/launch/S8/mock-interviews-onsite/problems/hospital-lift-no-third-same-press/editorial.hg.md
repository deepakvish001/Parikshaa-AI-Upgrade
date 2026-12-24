## Samasya

**Niyamon ke andar floor s se floor t tak kam se kam button presses dhoondho.**

```text
Input          Output
10 1 7 2 1 0   6
```

Teen up wala seedha raasta mana hai, aur do down jodkar chhe presses sabse achha hai.

## Samasya samjho

- `u` aur `d` dono buttons ki tay chhalaang hain.
- Band floors par ruk nahi sakte par unhe paar kar sakte ho.
- Koi button lagataar teen baar nahi; t na mile to `-1` print karo.

> **Note:** Ek floor par do arrivals alag hain agar unke aakhri presses alag hain.

## Hal tak pahuncho

### Example 1: history kyun matter karti hai

Maano tum floor 7 par up, up ke baad ho. Sirf down khula hai. Ab maano floor 7 par down, up ke baad ho. Tab dono buttons khule hain. Sirf floor yaad rakhne wali search inhe barabar maan legi.

**Kyun ye example?** Ye theek wahi cheez dikhata hai jo floors par seedhi search ko todti hai.

### Brute force

p presses ke baad ki har possible state rakho aur usse agla set banao, purani bhool kar. 100000 floors aur na milne wale target par ye hazaron states ko laakhon baar dohrata hai.

### Optimal

State matlab floor, aakhri button, aur wo lagataar ek baar laga ya do baar. Har floor par zyada se zyada paanch aise codes hain, to karib 500000 states. Start se breadth-first search har state ko ek baar dekhti hai. Wo move chhodo jo building se bahar jaaye, band floor par ruke ya teesra lagataar press ho. Floor t pehli baar dikhe, wahi sabse kam presses hain.

## Code likho

Input padho, `liftPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hospital-lift-no-third-same-pr-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: states ki jagah floors ko visited mark karna.

**Jab niyam tumhare pichhle moves dekhta hai, to un moves ko state ka hissa banao.**
