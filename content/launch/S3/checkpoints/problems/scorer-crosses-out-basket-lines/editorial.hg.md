## Samasya

**Kaatne ke baad top player aur uska total batao.**

```text
Input         Output
5             meena 6
add ravi 4
add meena 6
add ravi 5
cross
add ravi 2
```

ravi 4, meena 6 aur ravi 5 likhe jaate hain, phir ravi 5 kat jaata hai, phir ravi 2 likha jaata hai. Dono ke 6 hain, aur meena alphabet me pehle aata hai.

## Samasya samjho

- `cross` sabse aakhri bachi line ko cancel karta hai, wo kisi ki bhi ho.
- Khaali sheet par `cross` ignore hota hai.
- Sirf player ka total matter karta hai, lines ki ginti nahi.

> **Note:** Lagataar do cross do lines peeche jaate hain, ek ke baad ek.

## Hal tak pahuncho

### Example 1: lagataar do cross

anu 3, bob 5, anu 4 likho. Ek cross anu 4 hatata hai. Doosra cross bob 5 hatata hai. Sirf anu 3 bachta hai, to jawab anu 3.

**Kyun ye example?** Doosre cross ko kati hui line se aur peeche jaana padta hai.

### Brute force

Har `add` ke liye aage ki instructions dekho ki koi cross us tak pahunchta hai. 50000 instructions me ye ek billion se zyada steps ho sakte hain.

### Optimal

Sabse aakhri bachi line stack ka top hai. `add` par push karo, aur `cross` par stack khaali na ho to pop. Saari instructions ke baad bachi lines ke points map me naam ke hisaab se jodo. Map par chal kar sabse bada total rakho, aur barabar total par chhota naam. Total 5·10^10 tak ja sakta hai, isliye 64-bit type lo.

## Code likho

Input padho, `bestScorer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scorer-crosses-out-basket-line-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: padhte waqt sirf totals rakhna, aur phir pata na hona ki kaunsi line wapas leni hai.

**Jab sabse nayi cheez wapas leni ho, stack lagao.**
