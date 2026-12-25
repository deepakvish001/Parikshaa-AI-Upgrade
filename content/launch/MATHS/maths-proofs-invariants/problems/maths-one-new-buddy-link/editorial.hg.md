## Samasya

**Batao ki saare score 0 bina naye link ke, ek naye link se, ya kabhi nahi ho sakte.**

```text
Input       Output
5 3         1
3 1 1 4 1
1 2
2 3
4 5
```

Group 1-2-3 ka difference 3 + 1 - 1 = 3 hai aur group 4-5 ka 4 - 1 = 3. Dono ke beech ek link ek doosre ko kaat sakta hai.

## Samasya samjho

- Ek move link ke dono rooms ko same `k` se badalta hai.
- Har connected group alag se dekha jaata hai.
- Naya link do groups ko ya ek hi group ke do rooms ko jod sakta hai.

> **Note:** Ek room wala group kharaab hai jab uska score 0 nahi.

## Hal tak pahuncho

### Example 1: teen rooms ka path

Path 1-2-3 par scores 2, 0, 2 lo. Rooms 1 aur 3 ka colour same hai, to difference 4 hai aur group kharaab. Link 1-3 se triangle banta hai. Total 4 even hai, to ab saaf ho sakta hai: link 1-3 par -2 ka ek move.

**Kyun ye example?** Theek karne ke liye group ke andar ka link chahiye, jo aasani se chhoot jaata hai.

### Brute force

Har pair ko naya link maan kar saare groups dobara check karo. Ye karodon pairs hain, bahut slow.

### Optimal

Har group ko do colours se colour karo. Ho jaaye to black total minus white total kabhi nahi badalta aur 0 hona chahiye. Odd cycle ho to sirf total ki parity tay hai aur even honi chahiye. Kharaab groups gino. Teen ya zyada: namumkin. Ek ya do: dekho kaunsa ek link aisa group banata hai jo apna niyam poora kare.

## Code likho

Input padho, `oneLink` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-one-new-buddy-link-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sign ka niyam bhoolna. Do akele rooms ka score same hona chahiye, par bade groups me sirf differences ka size barabar hona chahiye.

**Har tukde ka invariant dhoondho, phir poocho ki ek naya edge us par kya karta hai.**
