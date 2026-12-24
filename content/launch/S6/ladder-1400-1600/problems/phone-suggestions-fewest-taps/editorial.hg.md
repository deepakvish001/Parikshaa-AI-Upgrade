## Samasya

**Har dost ko suggestion list use karke call karne ke sabse kam taps nikalo.**

```text
Input    Output
4        4 2 3 4
aman 5
amit 9
amar 7
amol 1
```

Ek letter par list amit, amar, aman hai, to 2, 3 aur 4 taps. amol chautha hai jab tak text amo na ho, wahan wo pehla hai, to 3 + 1 = 4.

## Samasya samjho

- List sirf typed text aur rank par depend karti hai.
- Peeche ki place me zyada taps, to ek extra letter sasta ho sakta hai.
- Poora naam likh kar call karne me length plus 1 lagta hai.

> **Note:** Type karte waqt dost ki rank nahi badalti, sirf ye badalta hai ki prefix aur kaun share karta hai.

## Hal tak pahuncho

### Example 1: jaldi chunna hamesha best nahi

Maan lo mina ka 1 call hai aur m se shuru do doston ke zyada calls hain. m ke baad mina place 3 par hai: cost 4. mi ke baad akeli, place 1: cost 3. Lamba prefix jeetta hai.

**Kyun ye example?** Isse dikhta hai ki har prefix length try karni hai, pehli par rukna nahi.

### Brute force

Har dost aur har prefix ke liye saare doston ko scan karke upar wale gino. 20000 doston me ye arbon checks hain.

### Optimal

Doston ko calls phir naam se sort karo. Usi order me har naam ko letter-dar-letter trie ya prefix map me chalao aur har counter me 1 jodo. Jodne ke turant baad counter wahi dost ki us prefix par place hai, kyunki pehle sirf behtar dost aaye. 3 tak ho to `length + place` try karo. Length plus 1 se bhi milao.

## Code likho

Input padho, `fewestTaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phone-suggestions-fewest-taps-run]]

Time complexity O(n log n + S), S is the total number of letters hai aur extra space O(S) hai.

Aam galti: pehle hi prefix par ruk jaana jahan naam dikhe, ya tie input order se todna.

**Rank order me daalo, counter hi place hai.**
