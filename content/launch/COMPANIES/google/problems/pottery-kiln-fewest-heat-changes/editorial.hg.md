## Samasya

**Pehle-baad wale niyamon ke saath kaamon ka aisa kram banao ki bhatti ki aanch kam se kam baar badle.**

```text
Input     Output
4 3       2
2 1 2 1
1 2
2 3
1 4
```

Kaam 1, 2, 3 ki chain tez, dheemi, tez jaati hai, to kam se kam 2 changes chahiye. Kaam 4 dheema hai aur beech wale block me aa jaata hai, to 2 kaafi hain.

## Samasya samjho

- `heat[i]` me 1 dheemi aur 2 tez aanch hai.
- Niyam `a b` kaam `a` ko kaam `b` se pehle rakhta hai, zaroori nahi ki theek pehle.
- Pehli aanch muft hai, to wo gini nahi jaati.

> **Note:** Niyamon me circle ho to har kram namumkin hai. Aanch aasaan lage tab bhi ye check karna hai.

## Hal tak pahuncho

### Example 1: do chains jinhe ulti shuruaat chahiye

Aanch 1, 2, 2, 1 lo, niyam 1 pehle 2 se aur 3 pehle 4 se. Pehli chain dheemi phir tez hai, doosri tez phir dheemi. Dheemi se shuru karo: kaam 1, phir kaam 2 aur 3 tez par, phir kaam 4 dheemi par. Ye 2 changes hain. Tez se shuru karne par bhi 2 hain, to jawab 2.

**Kyun ye example?** Har chain ko akele 1 change chahiye, par dono ko saath me 2. Sabse lambi chain dekhna kaafi nahi.

### Brute force

Saare sahi kram aazmao, ya poore hue kaamon ke set aur current aanch ki states. Ye 2 ki power n se badhta hai, to lagbhag 15 kaam hi ho sakte hain.

### Optimal

Kram ko ek jaisi aanch ke blocks me kaato. Pehle block ki aanch tay kar lo. Aage blocks ki aanch baari-baari badalti hai, to block ki parity aanch batati hai. Kaam apne se pehle wale har kaam ke block se pehle nahi ho sakta, aur aanch alag ho to baad ke block me hoga. To kaam ka sabse pehla block uske incoming niyamon par in values ka maximum hai. Ye saare blocks ek saath chal sakte hain, kyunki ek block ke andar kaam topological kram me niyam maante hain. Dono pehli aanch ke liye ye karo aur chhota sabse bada block lo. Kahn ka tareeka kram bhi deta hai aur circle bhi pakadta hai.

## Code likho

Input padho, `fewestChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pottery-kiln-fewest-heat-chang-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: Pehli aanch dheemi maan lena, ya seedhi queue se nikaal kar aanch ke badlav ginna.

**Jab kram tum chun sakte ho, to poochho ki har node sabse jaldi kis block me aa sakta hai.**
