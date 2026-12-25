## Samasya

**Wo saare students batao jinse har yaad wala minute theek-theek aata hai.**

```text
Input   Output
5 5 2   2
1 2     2 4
2 3
3 4
4 1
4 5
1 1
3 1
```

Sample 1 me students 2 aur 4, dono 1 aur 3 se ek friendship door hain. Baaki har student unme se kisi ek se 0 ya 2 door hai.

## Samasya samjho

- Pehli baar sunne ka minute friendships ki sabse kam ginti hai.
- Minute `0` wala student khud starter hai.
- Jis student tak khabar pahunch hi nahi sakti wo kabhi fit nahi hota.

> **Note:** "Pehli baar suna" ka matlab theek shortest doori. Lambi walk, do zyada wali bhi, nahi chalti.

## Hal tak pahuncho

### Example 1: ek line me friends

Friends line 1-2-3-4-5 me, student 1 kehta hai minute 2 aur student 5 bhi minute 2. 1 se doori 2 par sirf student 3 hai. 5 se bhi doori 2 par sirf student 3. To jawab student 3 hai.

**Kyun ye example?** Har yaad akele ek set chhodti hai, aur jawab saare sets ka common hissa hai.

### Brute force

Har student se khabar failao: 100000 searches, har ek 100000 friendships par. Bahut slow.

### Optimal

Do students ke beech ki doori dono taraf same hai. To search un `k` students se karo jinhe yaad hai, jo zyada se zyada 8 hain. Search `j` me har us student ko mark do jo theek `d_j` door hai. Saari searches ke baad `k` marks wale students possible starters hain. Unhe number kram me padhne se sahi order milta hai.

## Code likho

Input padho, `possibleStarters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:who-started-the-canteen-news-run]]

Time complexity O(k · (n + m)) hai aur extra space O(n + m) hai.

Aam galti: un students ko maan lena jo bataye minute se pehle hi speaker tak pahunch jaate hain.

**Jab unknowns bahut hon aur clues kam, to clues se search karo.**
