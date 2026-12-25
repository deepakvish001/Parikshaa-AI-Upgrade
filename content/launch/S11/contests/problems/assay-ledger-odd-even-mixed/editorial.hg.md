## Samasya

**Rakhi hui lines se takrane wali har line kaato, aur har gehne ke liye batao ki wo pakka shuddh, pakka milawati ya anjaan hai.**

```text
Input   Output
3 4     1
110 1   MPP
011 0
101 0
001 0
```

Pehli do lines milkar gehne 1 aur 3 ke group ki ginti odd banati hain, to even kehne wali teesri line kat-ti hai.

## Samasya samjho

- Result sirf milawati gehnon ki ginti ki parity hai.
- Dobara likhi sachchi line rakhi jaati hai, kaati nahi.
- Kati line dobara kabhi use nahi hoti.

> **Note:** Do lines jodne ka matlab groups ka XOR aur results ka XOR.

## Hal tak pahuncho

### Example 1: teen gehne

Lines `111` odd, `011` even aur `001` odd. Pehli do jodne par gehna 1 odd, to wo milawati hai. Teesri se gehna 3 milawati, aur phir gehna 2 milawati.

**Kyun ye example?** Gehna 1 saabit hota hai jabki koi line akele uska naam nahi leti.

### Brute force

Har line par 2^n choices try karo. 60 gehnon par ye kabhi khatam nahi hoga.

### Optimal

Har line ko bit mask aur result ki tarah likho. Har sabse oonche bit ke liye zyada se zyada ek mask rakho. Nayi line ko rakhe masks se reduce karo. Kuch bache to store karo. Kuch na bache aur result 1 ho to kaat do. Ant me har rakhe mask se wo bits saaf karo jinka apna mask hai. Gehna tabhi pakka hai jab uske mask me sirf wahi bit bache.

## Code likho

Input padho, `readLedger` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:assay-ledger-odd-even-mixed-run]]

Time complexity O(m · n) hai aur extra space O(n) hai.

Aam galti: back reduction se pehle hi akele bit wale masks dekhna.

**Modulo two wali linear baaton ke liye basis banao, phir poora reduce karo.**
