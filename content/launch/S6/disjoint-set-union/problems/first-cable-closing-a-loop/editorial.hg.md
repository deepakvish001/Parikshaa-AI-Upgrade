## Samasya

**Pehli cable dhoondo jo pehle se jude do towers ko jodti hai, aur aisi saari cables gino.**

```text
Input   Output
4 5     3 2
1 2
2 3
3 1
3 4
4 2
```

Cables 1 aur 2 towers 1, 2 aur 3 ko jodti hain. Cable 3 towers 3 aur 1 ko jodti hai, to wasted hai. Cable 4 tower 4 ko laati hai. Cable 5 jude hue 4 aur 2 ko jodti hai, to wo bhi wasted hai.

## Samasya samjho

- Juda hona matlab seedhe ya pehle ki cables ki kisi bhi chain se.
- Wasted cable se kabhi ye nahi badalta ki kaun se towers jude hain.
- Cables ki numbering 1 se shuru hoti hai.

> **Note:** Jab tak koi cable wasted nahi, har network ek tree hai.

## Hal tak pahuncho

### Example 1: do hisse aur ek repeat

5 towers lo. Cables 1-5 aur 2-3 do chhote networks banati hain. Cable 5-3 unhe jodti hai, jabki dono siron par pehle se cable thi. Phir cable 1-2 ek hi network ke andar hai, to cable 4 pehli wasted cable hai.

**Kyun ye example?** Teesri cable ke dono towers use ho chuke the, phir bhi wo kaam ki hai. Akele towers ko dekhna kaafi nahi.

### Brute force

Har cable se pehle ek sire se purani cables me search karo ki doosra milta hai ya nahi. Lambi chain par ye billion se zyada steps hain.

### Optimal

Disjoint set union rakho. Cable number i ke liye dono towers ke leaders dhoondo aur raaste chhote karo. Same hon to ginti me 1 jodo aur pehli baar ho to i likh lo. Warna chhote network ko bade ke neeche lagao. Aakhir me likha hua number print karo, jo kuch match na hone par -1 rehta hai, aur ginti.

## Code likho

Input padho, `loopCables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-cable-closing-a-loop-run]]

Time complexity O(n + m · α(n)) hai aur extra space O(n) hai.

Aam galti: cable ko sirf isliye wasted maan lena ki dono towers par pehle se koi cable hai.

**Edge tabhi loop banati hai jab uske siron ka leader pehle se ek ho.**
