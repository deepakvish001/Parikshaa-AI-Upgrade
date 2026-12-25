## Samasya

**Kisi time ke dono taraf ki sabse paas wali departure kaise dhoondhein, aur times ka poora hissa tezi se kaise hatayein?**

```text
Input       Output
7           111
1 600 111   222
1 720 222   111
2 600       1
3 600       -1
4 700       1
5 600 600
4 700
```

"600 se" wale sawal mein 600 ki train aati hai, "600 ke baad" wale mein nahi. 600 se 600 tak cancel karne par ek train hatti hai, to 700 tak kuch nahi bachta.

## Samasya samjho

- Same time par doosra `put` train badal deta hai, isliye ek time par do kabhi nahi hoti.
- `cancel` mein dono kinare shamil hain.

> **Note:** `-1` ka matlab aisi train nahi hai.

## Hal tak pahuncho

### Example 1: teen trains

100, 200 aur 300 par trains rakho. Time 200 ke liye `lower_bound` 200 par khada hai aur `upper_bound` 300 par. 200 tak ka sabse baad wala time `upper_bound` se pehle ki entry hai, yaani 200. 150 se 300 cancel karo: `lower_bound(150)`, yaani 200 wali entry, se `upper_bound(300)`, yaani end tak, to do trains jaati hain aur 100 rehti hai.

**Kyun ye example?** isme theek milna aur do keys ke beech ka gap dono dikhte hain.

### Brute force

Har sawal par har departure dekho aur sabse achha candidate rakho. Lagbhag `40000` departures aur `40000` sawal par ye ek billion se zyada visits hain, time limit ke liye bahut slow.

### Optimal

`map` ek balanced search tree hai. Iske member `lower_bound` aur `upper_bound` `O(log n)` mein tree mein neeche jaate hain. `t` tak ke sabse baad wale time ke liye `upper_bound(t)` lo aur ek kadam peeche jao, agar wo `begin()` nahi hai. Cancel ke liye `lower_bound(a)` se `upper_bound(b)` tak ki half-open range erase karo; kharcha chhota hai, kyunki har entry ek hi baar erase hoti hai.

## Code likho

Ek `Timetable` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log n) hai aur extra space O(n) hai.

Aam galti: `std::lower_bound(m.begin(), m.end(), ...)` call karna. Jawab sahi aata hai, par map ke iterators jump nahi kar sakte, to wo node node chalta hai.

**Bounds map se hi maango.**
