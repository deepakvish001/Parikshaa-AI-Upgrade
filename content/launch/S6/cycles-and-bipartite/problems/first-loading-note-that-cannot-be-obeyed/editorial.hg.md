## Samasya

**Wo pehla note batao jo notes ke set ko namumkin bana de.**

```text
Input   Output
5 9     9
1 2 D
2 3 D
1 3 S
4 5 S
3 4 D
1 5 D
2 4 S
3 5 D
1 2 S
```

Pehle sample ke notes 1 aur 2 parcels 1 aur 3 ko saath rakhwate hain, aur agle notes maante hain. Note 9, note 1 ka ulta maangta hai.

## Samasya samjho

- Kaunsa pehla hai ye notes ke kram se tay hota hai.
- Do vans do rang hain: `S` rang wahi rakhta hai, `D` badalta hai.
- `0` matlab poori list mumkin hai.

> **Note:** Ek baar list namumkin ho gayi, to naye notes use theek nahi kar sakte.

## Hal tak pahuncho

### Example 1: teen parcels ke teen notes

Notes `1 2 S`, `2 3 D`, `1 3 S` hain. Parcel 1 ko van A, to parcel 2 ko A aur parcel 3 ko B. Note 3 chahta hai 1 aur 3 saath, par wo alag hain. Jawab 3.

**Kyun ye example?** Takraav ke liye teeno notes chahiye. Kisi ek pair ke do alag letters nahi hain.

### Brute force

Pehla 1 note jaancho, phir pehle 2, aur aise hi. Har jaanch ek poora walk hai, kul lagbhag 4 × 10^8 steps.

### Optimal

Maane ja sakne wale notes list ka shuru wala hissa hain, to uski length par binary search karo. Pehle `k` notes jaanchne ke liye unke links banao, har anchhue parcel ko van 0 do aur chalo. Link `S` par van copy karta hai aur `D` par ulta. Parcel ke paas pehle se doosri van ho to jaanch fail. Lagbhag 15 jaanch kaafi hain.

## Code likho

Input padho, `firstBadNote` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-loading-note-that-cannot-run]]

Time complexity O((n + m) · log m) hai aur extra space O(n + m) hai.

Aam galti: sirf ek hi pair ke do letters dhoondhna. Takraav lambi chains se bhi aata hai.

**Jab zyada rules sirf nuksaan kar sakte hon, to rules ki ginti par binary search karo.**
