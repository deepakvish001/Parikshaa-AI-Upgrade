## Samasya

**Har pooche gaye move me runner kaunsa corridor leta hai wo batao, bahut bade move number ke liye bhi.**

```text
Input   Output
3 4 2   1 2
1 2
2 1
2 3
3 2
3 2
```

Door 1 se runner 1 leta hai, phir 2 se wapas door 1, phir 1, phir 3 aur 4. To move 3 corridor 1 hai.

## Samasya samjho

- Haalat yaani runner ka door aur saare boards.
- Board apne door ke outgoing corridors me badhte number ke order me ghoomta hai.
- Har door par in aur out barabar hain, aur har door pahunch me hai.

> **Note:** Move numbers `10^18` tak hain, to 64-bit me padho.

## Hal tak pahuncho

### Example 1: ek door par loop aur ek side room

Door 1 par ek loop (corridor 1) hai aur corridor 2 door 2 tak jaata hai, corridor 3 wapas aata hai. Moves 1, 2, 3, phir dobara 1, 2, 3 hain. Pehle teen moves sab alag hain, to turant repeat hote hain.

**Kyun ye example?** Yahan shuruaati hissa nahi hai. Pehle sample me hai, isliye dono cases chalne chahiye.

### Brute force

Har haalat store karo jab tak koi lautti nahi. Ek haalat me hazaar boards hain aur haalat lakhon ho sakti hain, memory bahut zyada.

### Optimal

Maano lagataar `m` moves me `m` alag corridors aaye. Har door se utni baar nikle jitne uske exits hain, to har board ne poora chakkar liya. Saare corridors ek baar, yaani walk band hai, to runner wahin hai jahan hissa shuru hua tha. Haalat wahi, to moves har `m` step par repeat honge. Har corridor ka aakhri use yaad rakho taaki sab-alag hisse ki shuruaat pata rahe. Uski length `m` hote hi ruko; ye lagbhag `n · m` moves me ho jaata hai. Bade `t` ke liye us shuruaat se remainder lo.

## Code likho

Input padho, `signboardWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turning-signboards-in-backstag-run]]

Time complexity O(n · m + q) hai aur extra space O(m + n · m) hai.

Aam galti: ye maanna ki walk move 1 se repeat hoti hai, ya door 1 par lautte hi.

**Balanced graph par ghoomte boards wali walk aakhir me ek Euler circuit ke chakkar lagati hai.**
