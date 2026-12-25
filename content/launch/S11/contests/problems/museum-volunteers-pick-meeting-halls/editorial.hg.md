## Samasya

**Har group of halls ke liye sabse chhota total walking distance aur use paane wale halls ki ginti batao.**

```text
Input         Output
7 2           4 5
1 1 2 2 3 3   8 3
2 4 6
4 4 5 6 7
```

Pehli shift me do volunteers 4 passages door hain. Unke beech ka har hall 4 deta hai, to aise 5 halls hain.

## Samasya samjho

- Meeting hall me koi volunteer na ho, tab bhi chalega.
- Groups alag-alag hain, aur unke sizes ka jod zyada se zyada 6·10^4 hai.
- Har shift ke jawab me do numbers hain.

> **Note:** Ek passage paar karne se ek taraf ke s volunteers ek step paas aate hain aur baaki k − s ek step door jaate hain.

## Hal tak pahuncho

### Example 1: path par teen volunteers

Path 1-2-3-4-5 lo, volunteers 1, 4 aur 5 me. Hall 4 me walk 3 + 0 + 1 = 4 hai. Halls 3 aur 5 me 5 hai. Jawab 4, 1 hall. 5 wala volunteer na ho to halls 1 se 4 sab 3 dete.

**Kyun ye example?** Odd group ka ek best hall hota hai, even group ka lamba path ho sakta hai.

### Brute force

Har volunteer se poora museum search karne me n guna volunteers, lagbhag 5·10^9 steps.

### Optimal

Jis passage ke ek taraf s volunteers hain wo best total me min(s, k−s) deta hai. Agar 2s = k ho to dono sire barabar achche hain, aur aise saare passages ek path banate hain. To ginti 1 plus unki sankhya hai. Group ke hall aur common ancestor ke beech ke saare passages ka s same hota hai. Isliye virtual tree banao: halls ko entry order se sort karo, padosiyon ke lowest common ancestors jodo, aur har edge ko uski lambai ke saath ek baar me lo.

## Code likho

Input padho, `meetingHalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:museum-volunteers-pick-meeting-run]]

Time complexity O((n + K) + K log K), K is the sum of k hai aur extra space O(n) hai.

Aam galti: lowest common ancestor par milna, ya sirf ek best hall ginna.

**Har edge ke dono taraf gino, aur sirf chune hue nodes ke beech ki edges lo.**
