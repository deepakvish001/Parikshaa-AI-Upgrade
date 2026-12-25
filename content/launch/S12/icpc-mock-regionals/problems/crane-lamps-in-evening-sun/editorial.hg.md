## Samasya

**Har ray slope `p/d` ke liye wo lamp gino jinhe west ki koi crane block nahi karti.**

```text
Input   Output
4 4     1 2 2 4
0 10
2 4
5 7
6 2
0 1
1 1
3 1
6 1
```

Aakhri teen lamps ki limits 6/2, 3/5 aur 5/1 hain. Pehla lamp har moment free hai. Har moment apne slope se strictly chhoti limits ginta hai, aur ek jodta hai.

## Samasya samjho

- Moment bas slope `s = p/d` hai. Bada slope, ooncha suraj.
- West wali crane lamp `j` ko tab block karti hai jab uski choti lamp `j` wali kiran par ya usse upar ho.
- Choti ko chhoona bhi block hai, isliye saare comparisons strict hain.

> **Note:** Suraj ooncha karne se lamp sirf khulta hai. Isliye har lamp ko ek hi number chahiye.

## Hal tak pahuncho

### Example 1: ek door ki oonchi crane aur ek paas ki chhoti

Cranes 0, 8 aur 10 par lo, heights 20, 9 aur 7. Lamp 2 ki limit 11/8 hai. Lamp 3 ke liye door wali choti 13/10 deti hai aur paas wali 2/2. Limit 13/10 hai, door wali crane se.

**Kyun ye example?** Paas wali crane faisla nahi karti, isliye poora outline chahiye.

### Brute force

Har moment ke liye west se east chalo aur ab tak roka gaya sabse ooncha ray level yaad rakho. Ye sahi hai, par `n · q` 400 million steps hai.

### Optimal

Lamp `j` tab sunlit hai jab `s` west wale har `i` ke `(h_i - h_j) / (x_j - x_i)` se strictly bada ho. Inme sabse bada wala nayi choti se pichli chotiyon ke upper outline par tangent hai. Outline ko stack me rakho: jab tak aakhri point, usse pehle wale point se nayi choti tak ki line par ya neeche ho, use pop karo. Tab stack ka top limit deta hai. Negative limit matlab hamesha sunlit. Baaki limits sort karo aur har slope par binary search karo. `a/b < c/e` ko `a*e < c*b` se compare karo; products `10^18` tak jaate hain aur 64 bits me aa jaate hain.

## Code likho

Input padho, `sunlitLamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crane-lamps-in-evening-sun-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: slopes ko `double` me compare karna. Ek billion ke aas paas wale do alag fractions same value ban sakte hain.

**Jab har cheez sirf ek baar badalti hai, uska badalne wala point nikaalo aur sort karo.**
