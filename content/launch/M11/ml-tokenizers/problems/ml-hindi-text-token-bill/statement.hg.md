**Token** text ka ek tukda hai, jaise language model use padhta hai, aur model ka maalik har token ke paise leta hai. Jis tokenizer ne zyada tar English se seekha ho, wo Hindi ko kahin zyada tukdon mein kaatta hai. Isliye wahi notice ek script mein doosri se mehenga padta hai.

Chitthiyan chhaantne wale office ke paas wahi `m` notices `k` scripts mein likhe hain. Har script ke liye use teen numbers chahiye:

1. **Tokens per letter**: script ke saare tokens, bhaag script ke saare letters. Neeche wala wrapper yahan nahi ginte.
2. **Bill rupaye mein**. `m` notices ka poora set `sends` baar bheja jaata hai. Bheje gaye har notice par `extra` tokens ka wrapper bhi lagta hai, aur uske paise bhi lagte hain. Ek million tokens ka daam `price` rupaye hai.
3. **Pehli script ka kitna guna**: is script ka bill, bhaag script 0 ka bill.

$T_{ij}$ matlab script $i$ mein notice $j$ ke tokens. Tab bill hai

$$\text{bill}_i = \frac{\text{sends} \cdot \text{price} \cdot \sum_{j} (T_{ij} + \text{extra})}{1000000}$$

**`script_bill(letters, tokens, extra, sends, price)` likho.** `letters` aur `tokens` shape `(k, m)` ke `int64` arrays hain: har script ki ek row, har notice ka ek column. `extra` aur `sends` poore numbers hain aur `price` float hai. Shape `(k, 3)` ka float array return karo, teeno numbers upar wale kram mein. Koi notice kisi script mein khaali ho sakta hai (0 letters, 0 tokens), par koi poori script khaali nahi hoti. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
