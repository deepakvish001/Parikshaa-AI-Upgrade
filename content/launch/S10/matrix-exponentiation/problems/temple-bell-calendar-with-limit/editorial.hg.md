## Samasya

**`n` dino ke calendars gino jahan lagataar `k` dino me zyada se zyada `m` baar ghanti baje.**

```text
Input   Output
5 3 1   9
```

Kisi bhi 3 dino me zyada se zyada 1 ghanti ho to do ghanti wale din kam se kam 3 door hone chahiye. 1 khaali calendar, ek ghanti wale 5 aur do ghanti wale 3.

## Samasya samjho

- `k` window ki chaudai hai aur `m` uske andar ki limit.
- `k` se chhota calendar bhi sirf `m` ghanti rakh sakta hai.
- `k` bahut chhota hai jabki `n` bahut bada.

> **Note:** Naye din ko jaanchne ke liye sirf pichhle `k - 1` din chahiye. Usse purane din har us window se bahar ho chuke hain jisme naya din hai.

## Hal tak pahuncho

### Example 1: lagataar do ghanti nahi

`k = 2` aur `m = 1` ho to ghanti ke baad wala din chup rehna chahiye. Lambai 1, 2, 3 ke 2, 3 aur 5 calendars hote hain.

**Kyun ye example?** History sirf ek bit hai, aur ginti Fibonacci ki tarah badhti hai.

### Brute force

Din-ba-din chalo aur har history ki ginti rakho. Cost `O(n · 64)` hai, `n` 10^18 ke paas ho to namumkin.

### Optimal

`k - 1` dino ki wo histories likho jinme zyada se zyada `m` ghanti hain. Har ek se chup din jodo, ya ghanti wala din agar ghanti `m` se zyada na ho. Nayi history sabse purana din chhod deti hai. Isse zyada se zyada 64 size ka tay matrix banta hai. Poori chup history se shuru karo, jo calendar se pehle ke dino jaisi hai, squaring se matrix `n` baar lagao aur sab entries jodo.

## Code likho

Input padho, `countCalendars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-bell-calendar-with-limi-run]]

Time complexity O(S^3 · log n), S ≤ 64 hai aur extra space O(S^2) hai.

Aam galti: `k` se chhote calendar ko niyam se azaad maanna.

**Chhoti window chhote states banti hai, aur bahut badi lambai matrix power.**
