```text
start
while (condition) {
    work
    change
}
```

Har chalne wale loop ke **teen hisse** hote hain:

1. **Shuruaat:** loop se pehle loop variable ko pehli value do (`int i = 1;`).
2. **Shart:** **har round se pehle** jaanchi jaati hai. Sach ho to block chalta hai; jhooth ho to loop khatam aur program `}` ke baad aage badhta hai (`i <= n`).
3. **Badlaav:** block ke andar variable ko us taraf le jao jahan condition jhooth bane (`i++`).

Agar shuru me hi condition jhooth ho, to block **zero baar** chalta hai. n = 0 ke liye Udaharan 1 khaali line chhaapta hai, jo sahi hai.

**Badlaav bhoole, aur loop kabhi khatam nahi hota.** `while (i <= n) { cout << i; }` hamesha 1 chhaapta rehta hai, kyunki `i` 1 hi rehta hai. Ye **infinite loop** hai; judge par Time Limit Exceeded deta hai. Program atka lage to pehle badlaav wali line dekho.

Java note: Udaharan 1 ka Java tab numbers `StringBuilder` me ikattha karke aakhir me ek baar chhaapta hai; lambe loop ke andar chhapna Java me dheema hai. S3 ise vistaar se samjhata hai.
