## Samasya

**Chat ki spellings ko sound key se group karo aur har word ko uske group ki sabse aam spelling mein badlo.**

```text
Input                                        Output
1                                            2 4
8                                            nahi bhai nahi accha hai nahi accha accha
nahi bhai nahin achha hai nahi accha accha
1 hai
```

`nahin` rule 5 se apna aakhri `n` khota hai aur `nahi` se milta hai. `achha` aur `accha` dono `aca` bante hain, aur `accha` 2 ke mukable 1 se jeetta hai. Isliye do jagah badalti hain aur chaar alag words bachte hain.

## Samasya samjho

- Key sirf group banane ke liye hai. Wo kabhi print nahi hoti.
- Rules ka order zaroori hai: pehle `h` jaata hai, phir double letters.
- Rakhne wala word na badalta hai, na vote deta hai.

> **Note:** Aise rules sach mein alag words ko bhi jod dete hain. Jo tumhe pata hain unke liye keep list hai.

## Hal tak pahuncho

### Example 1: ghee ke baare mein messages

Words `ghee`, `ghi`, `gheee`, `ghi`. Rule 1 chaaron ko `ghi` banata hai, aur rule 3 `gi`. Count `ghi` ka 2 hai aur baaki dono ka 1, isliye sab `ghi` bante hain: do jagah badalti hain.

**Kyun ye example?** `achha` aur `accha` dikhate hain ki kisi spelling ka sahi hona zaroori nahi: wo ek teesre roop mein milti hain.

### Brute force

Har word ke liye poori chat chalo aur uska group dobara gino. 60,000 words par ye 3.6 billion comparisons hain.

### Optimal

Pehle spellings gino. Chat mein alag spellings words se bahut kam hoti hain, isliye har ek ki key ek hi baar banao. Har key ke liye sabse achhi spelling yaad rakho, ghatte count, phir length, phir alphabet se. Chat par ek aakhri chakkar har word badalta hai aur badlaav ginta hai.

## Code likho

Input padho, `one_spelling` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `h` hatane se pehle double chhota karna. `achchha` mein do `c` tabhi padosi bante hain jab `h` ja chuka ho, isliye double sabse baad mein hatana hai.

**Key batati hai kaun saath hai, aur count batata hai unka naam kya hoga.**
