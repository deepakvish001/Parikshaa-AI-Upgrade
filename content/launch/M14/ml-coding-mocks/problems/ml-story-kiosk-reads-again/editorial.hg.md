## Samasya

**`T` words likhne ki multiplications memory ke saath aur bina gino, memory ke bytes aur sabse bada hissa bhi.**

```text
Input               Output
1                   128 196 24 tables tables
1 2 1 1 3 5 2 2 2
```

Memory ke saath teen words padhe jaate hain aur bina 2 + 3 = 5. Zyada wale 68 mein tables aur `wide` ke do aur words ke 56 hain, aur `looks` ke 12.

## Samasya samjho

- Pehli baari dono tareekon mein saare `p` words padhti hai.
- Har baari ek word likhti hai, isliye `guess` dono mein barabar hai.
- Aakhri likha word kabhi nahi padha jaata, isliye rakha bhi nahi jaata.

> **Note:** Asli kiosk mein shuru ka text aksar lamba aur jawab chhota hota hai. Tab pehli baari hi zyadatar kaam hai, aur memory kam bachati hai.

## Hal tak pahuncho

### Example 1: shuru mein do words, likhne ko teen

Bina memory baariyan 2, 3 aur 4 words padhti hain, kul 9. Wo 3, 6 aur 10 words dekhti hain, kul 19. Memory ke saath 4 words padhe jaate hain, aur wo 1 + 2 + 3 + 4 = 10 dekhte hain.

**Kyun ye example?** Bas ye do sums chahiye, 9 aur 19; baaki sab daam hain.

### Brute force

Har baari aur har word ko chalao. 10 million words likhne ho to lagbhag 10^14 steps.

### Optimal

Sirf do ginti kaam ki hain: padhe gaye words aur dekhe gaye words. Memory ke saath wo `n = p + T - 1` aur `n(n + 1) / 2` hain. Bina memory baariyon mein `p` se `n` tak words hain. Unka sum `T(p + n) / 2` hai, aur dekhe gaye words `m(m + 1)(m + 2) / 6` ki do values ka difference. Daam se guna Python ke apne poore numbers mein karo, jo kabhi overflow nahi hote.

## Code likho

Input padho, `kiosk_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Bina memory ke sirf sabse naye word ko peeche dekhne dena. Saare purane words bhi dobara nikaale jaate hain.

**Gino ki kya padha gaya aur kya dekha gaya, daam apne aap nikal aata hai.**
