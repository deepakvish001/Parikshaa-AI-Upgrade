## Samasya

**Line ulti bhi hoti hai aur badhti bhi hai; patton ko patle patton ke paar sarkao.**

```text
Input         Output
6 6           3
5 2 3 5 1 4   1
1 1           2
1 1           1
2 1 6         2
1 1
1 1
4 6
```

Pehla slide barabar motai wale patte ke pehle rukta hai, jo tie ka niyam dikhata hai.

## Samasya samjho

- Slide sirf ek patta hilata hai; paar hue patte ek jagah aage aate hain.
- Barabar motai use rok deti hai.
- Jagah abhi wali line ki hai.

> **Note:** Nayi jagah purani jagah plus paar kiye patton ki ginti hai.

## Hal tak pahuncho

### Example 1: haath se ek slide

6 2 4 7 1 lo aur jagah 1 sarkao. Uske peeche 2, 4, 7, 1 hain. Pehla kam se kam 6 wala 7 hai, to wo 2 patte paar karta hai. Line 2 4 6 7 1 banti hai aur nayi jagah 3 hai.

**Kyun ye example?** Wo kai patte paar karta hai aur line ke beech me mote patte par rukta hai.

### Brute force

Patte ko ek-ek step swap karke badhao, aur siron ko swap karke ulta karo. Dono poori line chal sakte hain, karib 10^9 steps.

### Optimal

Line ko jagah ke order wale treap me rakho aur har subtree ki sabse zyada motai rakho. Chuna patta alag split karo. Peeche wale hisse me ek walk bata deti hai ki shuru ke kitne patte patle hain: left subtree ka maximum h tak pahunche to left; warna node pahunche to ruko; warna left subtree aur node gino aur right jao. Wahan split karke patta merge karo. Bachchon ko dekhne se pehle pending reversal lagao.

## Code likho

Input padho, `slideLeaves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:slide-leaf-past-thinner-leaves-run]]

Time complexity O(n + q log n) hai aur extra space O(n + q) hai.

Aam galti: reversal flag push kiye bina utarna, jisse left aur right purane rehte hain.

**Har subtree ka maximum "pehla kaafi bada element" ko ek walk bana deta hai.**
