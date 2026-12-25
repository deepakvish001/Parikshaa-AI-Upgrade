## Samasya

**Wahi porters har halt par ek doosre ka intezaar karein aur har halt ek baar report ho, ye kaise?**

```text
Input   Output
3 1     halt 1: total 22, busiest porter 2
4 9 9
```

Halt mein `4`, `9` aur `9` bags hain, to total `22` hai. Porter 2 aur 3 `9` par barabar hain, aur chhota number jeetta hai.

## Samasya samjho

- Wahi `p` threads `h` baar milte hain.
- Halt ka note kisi ke aage badhne se pehle likhna hai, warna agle bags purane ko mita dete hain.
- Total har halt par zero se shuru hota hai.

> **Note:** threads kisi bhi order mein aate hain, to note likhne wala porter pehle se tay nahi ho sakta.

## Hal tak pahuncho

### Example 1: ek tez porter

`p = 2` lo. Porter 1 `5` load karke rukta hai. Porter 2 `8` lekar aata hai: wo aakhri hai, to barrier pehle action chalata hai, jo total `13` aur busiest porter 2 likhta hai. Phir dono chhootte hain. Ab porter 1 agle bags rakh sakta hai; purane gine ja chuke hain.

**Kyun ye example?** isse dikhta hai ki action us ek safe pal par chalta hai jab sab aa chuke hain aur koi gaya nahi.

### Brute force

`synchronized` mein aane walon ko gino aur ek round number rakho. Aakhri porter note likhe, round badhaye aur `notifyAll` kare; baaki tab tak rukein jab tak round wahi hai. Count par hi intezaar fail hota hai, kyunki agle halt ke liye count reset ho jaata hai.

### Optimal

`CyclicBarrier(p, action)` yahi karta hai. Har porter apne bags array mein apni jagah rakhta hai aur `await()` call karta hai. Aakhri ke aate hi wahi thread action chalata hai: halt number badhata hai, array jodta hai, pehli sabse badi value dhoondta hai aur note likhta hai. Tabhi sab chhootte hain, aur barrier agle halt ke liye tayyar hai. `await` rakhe hue bags ko action ko dikhata bhi hai.

## Code likho

Ek `PorterCrew` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h * p) hai aur extra space O(p) hai.

Aam galti: `CountDownLatch` lena, jo pehle halt ke baad khula hi rehta hai, ya total ko field mein rakhna aur kabhi saaf na karna.

**Unhi threads ke rounds ke liye barrier lo, aur har round ka ek baar wala kaam uske action mein rakho.**
