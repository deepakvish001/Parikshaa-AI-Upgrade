## Samasya

**Bharne ke liye rooms ka sabse sasta set nikalo jisse room 1 se room n ka sabse tez time badh jaaye.**

```text
Input         Output
6 7           7
0 4 3 5 2 0
1 2 1
2 6 3
1 3 2
3 4 1
4 6 1
1 5 3
5 6 2
```

Sabse tez time 4 hai, 1, 2, 6 se aur 1, 3, 4, 6 se. Dono ko rokna hai. Room 2 ka kharch 4 hai, aur doosre raaste par room 3, room 4 se sasta hai, to jawab 7 hai.

## Samasya samjho

- Sirf bharne se pehle wala sabse tez time matter karta hai. Dheema raasta khula reh sakta hai.
- Kharch rooms ka hai; passages ko block nahi kar sakte.
- Room 1 se room n ka seedha passage khud sabse tez ho to jawab `-1` hai.

> **Note:** Sirf sabse tez raaste band karna kaafi hai. Room 1 ko room n se poori tarah kaatne ki zarurat kabhi nahi.

## Hal tak pahuncho

### Example 1: do sabse tez raaste jinme ek room saajha hai

Sabse tez raaste 1, 2, 4, 5 aur 1, 3, 4, 5 lo, rooms 2, 3 aur 4 ke kharch 9, 9 aur 10 hain. 2 aur 3 bharne ka kharch 18 hai. Sirf room 4 bharne se dono raaste 10 me ruk jaate hain.

**Kyun ye example?** Yahan sabse saste akele rooms best chunaav nahi hain; ek mehenga saajha room jeetta hai.

### Brute force

Rooms ka har set try karo aur har baar shortest path dobara chalao. 500 rooms ke karib 2^498 sets hain.

### Optimal

Room 1 se Dijkstra chalao. u se v ki direction kisi sabse tez raaste par tabhi hoti hai jab `dist[u] + t = dist[v]`. Rakhi hui directions se bina cycle wala graph banta hai, aur usme 1 se n ka har raasta sabse tez hai. To hume rooms ka sabse sasta set chahiye jo is graph ke saare raaste kaat de. Har room ko in node aur out node me todo, beech me `pay` capacity ki edge. Rakhe hue passages ko bahut badi capacity do. Max-flow min-cut theorem se room 1 se room n ka maximum flow hi sabse sasta cut hai.

## Code likho

Input padho, `cheapestBlock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:slower-chase-through-the-studi-run]]

Time complexity O(m log n + n^2 · m) in the worst case, far faster in practice hai aur extra space O(n + m) hai.

Aam galti: sirf sabse tez raaston ki jagah poora graph kaatna. Isme un dheeme raaston ko rokne ka paisa bhi lagta hai jinka koi matlab nahi.

**Shortest time badhana ho to shortest path graph ko kaato.**
