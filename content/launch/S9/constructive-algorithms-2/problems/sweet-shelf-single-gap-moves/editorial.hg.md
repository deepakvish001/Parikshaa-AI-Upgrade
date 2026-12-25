## Samasya

**Ek khali jagah se har dibba sabse kam moves me apni jagah pahunchao.**

```text
Input       Output
5           6
2 1 4 3 0   1 2 5 3 4 5
```

Do jode ulte hain aur khali jagah pehle se 5 par hai, to har jode ke 3 moves, kul 6.

## Samasya samjho

- `0` khali jagah hai.
- Move us jagah se likhte hain jahan se dibba uthaya.
- List ki lambai sabse kam honi chahiye.

> **Note:** Jagah i apne dibbe ke ghar ki taraf teer hai. Ye teer jagahon ko loops me baant dete hain, aur khali jagah ko ghar n wali cheez maante hain.

## Hal tak pahuncho

### Example 1: khali jagah wala loop

`0 1 2` aur n = 3 lo. Khali jagah ka dibba 1 hai, use jagah 2 se lao. Ab khali jagah 2 hai, to dibba 2 ko jagah 3 se lao. Do moves me shelf theek.

**Kyun ye example?** Jis loop me khali jagah pehle se hai, use extra move kabhi nahi chahiye.

### Brute force

Saari arrangements par breadth-first search karo. Sahi minimum milta hai, par arrangements n! hain.

### Optimal

Ek move zyada se zyada ek dibbe ko ghar bhejta hai, to har galat dibbe ka ek move chahiye. Bina khali jagah wale loop me pehla move kisi ko ghar nahi bhej sakta, to ek extra lagta hai. Dono seemayein mil jaati hain: jab tak khali jagah n par nahi, us number ka dibba lao. Phir har galat jagah ka dibba jagah n me rakho aur wahi niyam dohrao jab tak khali jagah n par wapas na aaye.

## Code likho

Input padho, `tidyShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-shelf-single-gap-moves-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehle jagah n khali karna. Agar khali jagah lambe loop me thi, to wo move bekaar jaata hai.

**Pehle majboori wale moves gino, phir aisa plan banao jisme bas wahi hon.**
