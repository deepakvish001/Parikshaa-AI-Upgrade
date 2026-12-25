## Samasya

**Sabse saste doors lock karo jisse a se b na pahuncha ja sake aur x se y na pahuncha ja sake.**

```text
Input     Output
6 5       5
1 2 3 4
1 5 4
3 5 4
5 6 5
6 2 4
6 4 4
```

Pehle sample me 5 aur 6 ke beech wale door ke ek taraf 1 aur 3 hain aur doosri taraf 2 aur 4. 5 kharch wala ek door dono jhagde suljha deta hai.

## Samasya samjho

- Sirf rooms ke do jode alag hone chahiye.
- Ek locked door dono jhagdon me kaam aa sakta hai aur uska paisa ek hi baar lagta hai.
- Chaar me se do rooms ek hi ho sakte hain, jaise `a` = `x`.

> **Note:** Koi ek jhagda pehle akele nahi suljha sakte: ek ke liye best doors doosre ke liye kharab ho sakte hain.

## Hal tak pahuncho

### Example 1: dono orientations

4 rooms lo, door 1-3 kharch 1, 2-4 kharch 1, 1-4 kharch 10, 2-3 kharch 10, aur jode (1, 2), (3, 4). 1 ko 3 ke saath rakhne par 10 wale do doors katte hain, yaani 20. 1 ko 4 ke saath rakhne par 1 wale do doors katte hain, yaani 2.

**Kyun ye example?** Room 1 ka behtar saathi wo nahi jo tum pehle try karte ho.

### Brute force

Doors ka har set try karo aur dono jode check karo. 3000 doors ke 2^3000 sets hain.

### Optimal

Lock karne ke baad rooms jude hue groups me bat jaate hain. Har group ko ek side do, jisse a aur b alag hon aur x aur y alag hon. Do jodon ke saath ye hamesha ho sakta hai: jin groups ko alag hona hai wo triangle nahi bana sakte. Ek side ke groups ko milane me zyada locks nahi lagte. To optimal jawab me a, x ya y ke saath ek side par hai. Pehle case ke liye a aur x se juda source aur b aur y se juda sink badi capacity ke saath jodo aur maximum flow nikalo. x aur y badal kar dohrao. Chhota flow jawab hai. Agar koi room source aur sink dono par aa jaaye, to us case ki value bahut badi hoti hai aur wo haar jaata hai.

## Code likho

Input padho, `cheapestSeparation` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:keep-both-rival-pairs-apart-run]]

Time complexity two maximum flows hai aur extra space O(n + m) hai.

Aam galti: dono alag minimum cuts ko jodna. Tab dono me kaam aane wale doors ka paisa do baar lagta hai, aur sasta saajha door chhoot jaata hai.

**Do jodon me andaza lagao ki kaunse sire saath hain, har andaza ek aam cut hai.**
