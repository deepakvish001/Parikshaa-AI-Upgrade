## Samasya

**Gaane ke saare alag substrings ke liye unki occurrences se cover hue seconds jodo.**

```text
Input   Output
abca    20
```

"abca" me sirf "a" do baar sunai deta hai. Baaki har dhun ek baar, to uska airtime uski length hai. Kul 20.

## Samasya samjho

- Dhun ek hi baar gini jaati hai, chahe kitni baar aaye.
- Overlap wali jagahon se koi second do baar nahi ginta.
- Jod bada hota hai, isliye 64-bit numbers lo.

> **Note:** Alag dhunein lagbhag n^2 / 2 hain, to unhe groups me sambhalna padega.

## Hal tak pahuncho

### Example 1: overlap wali aur alag jagah

"aabaa" me dhun "aa" seconds 2 aur 5 par khatam hoti hai. Gap 3 hai aur length 2, to airtime 2 + min(3, 2) = 4. Dhun "a" 1, 2, 4, 5 par khatam hoti hai, gaps 1, 2, 1, to 1 + 1 + 1 + 1 = 4.

**Kyun ye example?** Ek gap dhun se chauda hai aur chhed chhodta hai, baaki nahi.

### Brute force

Har dhun lo aur uski jagah mark karo. 100000 suron me arbon dhunein hain.

### Optimal

L length aur sorted ends wali dhun ka airtime L plus padosi ends par min(gap, L) ka jod hai. Automaton ki ek state ki saari dhunon ke ends same hain, aur lengths len(link) + 1 se len tak. States ko sabse lambi se chhoti tak chalo aur har set of ends ko parent me merge karo, chhota bade me. Padosi ends ka pair kisi state par banta hai aur tab tak rehta hai jab tak beech me koi aur end na aaye. Itni der wo lengths ki ek lagataar range cover karta hai, todne wali state ki length plus 1 se apni janam length tak. To janam length yaad rakho, aur pair tootne par ya root par us range ka min(g, L) jod formula se jodo. Har insert bas kuch hi pairs banata aur todta hai.

## Code likho

Input padho, `totalAirtime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:total-airtime-of-every-tune-run]]

Time complexity O(n log^2 n) hai aur extra space O(n · 26) hai.

Aam galti: har state par har gap dobara jodna, jo repeat wale gaane par quadratic hai.

**Jo badalta nahi use dobara mat nikaalo; khatam hone par ek baar jodo.**
