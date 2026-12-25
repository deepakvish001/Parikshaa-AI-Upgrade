## Samasya

**Ek corridor band karne se katne wali telescope-rocket jodiyon ki sabse badi ginti batao, aur kitne corridors us tak pahunchte hain.**

```text
Input    Output
6 7      4 1
TT.RR.
1 2
2 3
3 1
3 4
4 5
4 5
4 6
```

Halls 1, 2 aur 3 ek ring banate hain, aur halls 4 aur 5 ke beech do corridors hain. Sirf 3-4 aur 4-6 museum ko todte hain. 3-4 se 2 × 2 jodiyan katti hain; 4-6 se sirf ek saada hall katta hai.

## Samasya samjho

- Damage jodiyon ka hai, halls ka nahi.
- Ring wale corridor ko ghoom kar paar kar sakte hain, to uska damage nahi.
- Parallel corridors ek doosre ko bachate hain.

> **Note:** Jab koi nuksaan nahi karta, to har corridor 0 par tie karta hai, ring wale bhi.

## Hal tak pahuncho

### Example 1: doubled corridor wala path

Halls T, R, R ek line me lo aur corridor 2-3 do baar ho. 1-2 band karne se ek telescope do rockets se katta hai: damage 2. 2-3 ka koi bhi corridor band karne se kuch nahi badalta. Jawab 2 aur 1.

**Kyun ye example?** Doubled corridor us walk ko pakadta hai jo istemaal hui corridor ki jagah parent hall ko chhodti hai.

### Brute force

Har corridor band karke dobara search karne me m guna (n + m), yahan lagbhag 7·10^9 steps.

### Optimal

Museum me depth-first chalo aur har hall ka entry time aur uske subtree se ek extra corridor lekar pahunchne wala sabse pehla time rakho. p se neeche x wala corridor tabhi museum todta hai jab wo time p ke entry time se baad ka ho. Wapas aate hue har subtree ke telescope aur rocket halls gino. Neeche t aur r, aur kul T aur R hon to damage t(R−r) + r(T−t) hai. Best aur uski ginti rakho. Best 0 ho to ginti m hai.

## Code likho

Input padho, `worstCorridor` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:repair-corridor-splits-telesco-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: jis corridor se aaye use chhodne ki jagah parent hall ko chhodna.

**Ek depth-first walk har todne wala corridor aur uske dono taraf ka hisaab de deti hai.**
