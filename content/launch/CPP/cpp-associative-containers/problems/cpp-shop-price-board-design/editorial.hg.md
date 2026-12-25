## Samasya

**Har item ke repeat hone wale daam kaise rakhein aur budget ke andar sabse achha kaise dhoondhein?**

```text
Input       Output
8           yes
1 aloo 30   20 30
1 aloo 20   30
1 aloo 30   -1
2 aloo 30   1
3 aloo
4 aloo 30
4 pyaz 50
5
```

`aloo` ke paas `20`, `30`, `30` hain. `30` withdraw karne se do mein se ek hatta hai, isliye sabse ooncha ab bhi `30` hai. `pyaz` ka koi offer nahi, isliye jawab `-1` aur sirf ek item gina jaata hai.

## Samasya samjho

- Barabar daam alag offers hain.
- "Budget se zyada na" mein budget khud shamil hai.
- Sawaal se item nahi banna chahiye.

> **Note:** jis item ka koi offer na bache use map se hatana padta hai.

## Hal tak pahuncho

### Example 1: do daamon ke beech budget

`chini` ke offers `40`, `45`, `45`, `60` hain. Budget `50` par `upper_bound(50)` `60` par hai; ek peechhe `45`. Budget `45` par wo phir `60` par hai, to `45`. Budget `39` par wo `begin()` hai, peechhe kuch nahi: `-1`.

**Kyun ye example?** `lower_bound(45)` `40` bata deta.

### Brute force

Har item ki list rakho aur har sawaal par padho. `30000` offers aur `30000` sawaalon par lagbhag nau sau million steps.

### Optimal

`map<string, multiset<int>>` lo. `post` mein `[]`, wahi ek jagah jahan banana sahi hai. Baaki map par `find` use karte hain. `withdraw` set mein ek iterator dhoondh kar erase karta hai, phir set khali ho to item hatata hai. `range` `begin()` aur `rbegin()` padhta hai. `within` set ka apna `upper_bound` le kar ek kadam peechhe jaata hai.

## Code likho

Ek `PriceBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: `std::upper_bound(s.begin(), s.end(), x)` call karna. Jawab sahi aata hai par node node chalta hai. Member `s.upper_bound(x)` tree mein neeche jaata hai.

**Container se poochho, free algorithm se nahi.**
