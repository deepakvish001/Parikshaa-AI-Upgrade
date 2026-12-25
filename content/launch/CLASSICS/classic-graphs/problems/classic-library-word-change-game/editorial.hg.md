## Samasya

**Sirf dabbe ke cards use karke start word se goal word tak sabse kam one-letter changes batao.**

```text
Input                           Output
cold warm                       4
6
cord card ward warm word wood
```

cold se cord se card se ward se warm me 4 moves lagte hain. Saare 4 letters alag hain, isliye koi chain chhoti nahi ho sakti.

## Samasya samjho

- Start ke baad ka har word card par hona chahiye, goal bhi.
- Ek move me ek letter badalta hai; letter jodna, hatana ya swap karna nahi.
- Koi chain na ho to jawab `-1` hai.

> **Note:** Words ek graph ke points hain, aur uske saare edges banane ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: detour wali chain

Start pin, goal den, cards pan, pen, den aur pit. pin se ek move door pan, pen aur pit hain. pen se ek badlav den deta hai. Yani 2 moves.

**Kyun ye example?** Paas wale words ek saath try hote hain, isliye pit jaisi bekaar branch jawab ko der nahi karti.

### Brute force

Cards ki saari jodiyan milao aur move counts tab tak ghatao jab tak kuch na badle. 20000 words par har round me 4 · 10^8 jodiyan hain.

### Optimal

Level by level dhoondho. Length 8 ke word ke sirf 8 · 25 possible neighbours hain, to har ek banao aur unused cards ke hash set me dhoondho. Card pehli baar queue karo aur set se hata do, kyunki baad ka raasta lamba hi hoga. Jis level par goal bane wahi jawab hai.

## Code likho

Input padho, `minChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-word-change-ga-run]]

Time complexity O(n · L² · 26) hai aur extra space O(n · L) hai.

Aam galti: moves ki jagah chain ke words ki ginti lautana, jabki moves ek kam hote hain.

**Alphabet chhota ho to neighbours dhoondhne ke bajaye khud banao.**
