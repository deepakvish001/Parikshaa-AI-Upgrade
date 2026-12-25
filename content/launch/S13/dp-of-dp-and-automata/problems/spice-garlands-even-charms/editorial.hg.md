## Samasya

**n masalon ki rings gino, ghumane par barabar maankar, jin par charms kul milakar even baar padhe ja sakte hain.**

```text
Input   Output
5 2 2   2
aab
bb
```

5 masalon ki 8 maalaon me se sirf aaaaa (luck 0) aur aaabb (luck 2) ka luck even hai.

## Samasya samjho

- Ghumayi hui rings ek hi maala hain, palti hui nahi.
- Luck me jagah aur charm ke pairs ginte hain.
- Charm ring se lamba ho sakta hai; padhna phir se ghoomkar chalta hai.

> **Note:** Har ring ke n ghumaav hain, aur kuch ghumaav use waisa hi chhod sakte hain.

## Hal tak pahuncho

### Example 1: ek ring jo khud ko dohrati hai

n = 2, letters a aur b, charm `a` lo. Rings aa, ab aur bb ka luck 2, 1 aur 0 hai, to jawab 2 hai. Ghumaav se: ghumaav 0 sab 4 rings ko fix karta hai, aur unme 2 ka luck even hai. Ghumaav 1 aa aur bb ko fix karta hai. Dono ek letter do baar likhne se bante hain, to dono even hain. (2 + 2) / 2 = 2.

**Kyun ye example?** Block a ka luck odd hai, par aa ka luck even hai.

### Brute force

k^n rings likhna namumkin hai, aur 480 divisors me har ek ke liye poori matrix power bhi slow hai.

### Optimal

Burnside se jawab saare ghumaavon par fixed even rings ka average hai. Fixed ring d masalon ka block hai jo n/d baar likha gaya hai. Block ko hamesha padhte raho: charm automaton ki state sirf aakhri letters par depend karti hai, to wo d steps ki theek ek closed walk me aa jaati hai. Jo step odd charms poore kare uska weight −1 rakho. Tab d-th power ka trace T(d) even blocks minus odd blocks hai. n/d even ho to saare k^d blocks sahi hain; warna (k^d + T(d)) / 2. Traces characteristic polynomial ki recurrence maante hain, jo Newton's identities pehle traces se deti hain. To har d ka kharcha sirf x ki ek power hai, is polynomial ke modulo.

## Code likho

Input padho, `evenGarlands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-garlands-even-charms-run]]

Time complexity O(S^4 + D · S^2 · log n + √n), S ≤ 31 is the number of automaton states, D the number of divisors of n hai aur extra space O(S^2 + D) hai.

Aam galti: block even baar dohraya gaya ho tab bhi block ka luck even maangna.

**Ring par words closed walks hain, aur closed walks traces hain.**
