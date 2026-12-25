## Samasya

**Sabse chhota code batao, dictionary order me pehla, jo kisi use ho rahe code se na takraaye.**

```text
Input   Output
5 3     bab
a
baa
c
bb
bcc
```

`a` aur `c` poore codes hain, to unse kuch shuru nahi ho sakta. `b` ke neeche length 2 ka koi string free nahi, aur length 3 ka pehla free `bab` hai.

## Samasya samjho

- Takraav dono taraf se hai: naya code kisi used code ko aage nahi badha sakta, aur uski shuruaat bhi nahi ho sakta.
- Used codes aapas me bhi takraa sakte hain.
- Jab har branch band ho, to jawab `-` hai.

> **Note:** Pehle sabse chhota code jeetta hai. Dictionary order sirf same length wale codes ke beech lagta hai.

## Hal tak pahuncho

### Example 1: alag-alag length wale codes

Letters `a`, `b` aur codes `a`, `baa`, `bb` lo. Length 1: `a` use me hai aur `b` aage jaata hai. Length 2: `ba`, `baa` ki taraf jaata hai, aur `bb` use me hai. Length 3: `baa` use me hai, aur `bab` free hai.

**Kyun ye example?** Khaali jagah tab milti hai jab upar ke do level band ya aadhe bhare hote hain.

### Brute force

Saare strings length ke hisaab se banao aur har ek ko har code se milao. Strings bahut tezi se badhte hain, aur har ek ko 100000 tak comparisons lagte hain.

### Optimal

Used codes ka trie banao aur jahan code khatam hota hai wo node mark karo. String tabhi free hai jab uska raasta aakhri letter par trie se bahar jaaye aur usse pehle kisi marked node se na guzre. To trie par breadth first search karo, letters kram me. Marked children chhod do. Jo pehla child exist nahi karta wahi jawab hai, kyunki lengths kram me aati hain, aur ek length ke andar dictionary order me. Queue khaali ho jaaye to har raasta band hai.

## Code likho

Input padho, `freeCode` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-free-code-for-new-sta-run]]

Time complexity O(S · k), S is the total length hai aur extra space O(S · k) hai.

Aam galti: depth first dhoondhna. Wo dictionary order me pehla gap pakadta hai, jo kahin aur ke gap se bahut lamba ho sakta hai.

**Free code trie ka ek missing child hai, aur level order sabse paas wala dhoondhta hai.**
