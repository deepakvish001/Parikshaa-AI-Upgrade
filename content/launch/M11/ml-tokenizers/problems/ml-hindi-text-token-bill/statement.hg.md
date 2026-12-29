Jab model ka paisa har **token** ka lagta hai, to same notices alag scripts me kitne ke padte hain, compare karo. Zyadatar English se seekha tokenizer Hindi ko bahut zyada tukdon me kaat ta hai.

Wahi `m` notices `k` scripts me likhe hain. Har script ke teen numbers do:

1. **Tokens per letter**: script ke saare tokens bhaag script ke saare letters. Neeche wala wrapper yahan nahi ginta.
2. **Rupees me bill**. `m` notices ka poora set `sends` baar bheja jaata hai. Har bheje notice ke saath `extra` tokens ka wrapper bhi jaata hai, uska bhi paisa lagta hai. Das lakh (one million) tokens ka daam `price` rupees hai.
3. **Pehli script ke guna**: is script ka bill bhaag script 0 ka bill.

Script $i$ me notice $j$ ke tokens $T_{ij}$ hon, to bill hai

$$\text{bill}_i = \frac{\text{sends} \cdot \text{price} \cdot \sum_{j} (T_{ij} + \text{extra})}{1000000}$$

**`script_bill(letters, tokens, extra, sends, price)` likho.** `letters` aur `tokens` `(k, m)` shape ke `int64` arrays hain: har script ki row, har notice ka column. `extra` aur `sends` whole numbers hain aur `price` float. `(k, 3)` shape ka float array return karo jisme teen numbers upar wale order me hon. Kisi script me koi notice khaali ho sakta hai (0 letters, 0 tokens), par koi poori script khaali nahi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
