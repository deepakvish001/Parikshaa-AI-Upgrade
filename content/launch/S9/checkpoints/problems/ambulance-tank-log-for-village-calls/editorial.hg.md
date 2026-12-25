## Samasya

**Saari calls ke baad bharne ki ginti, pass calls aur bacha fuel batao.**

```text
Input      Output
4 20       1 1 10
6 3 15 5
```

6 km aur 3 km wale trip 20 me se 18 litre lete hain. 15 km wali call full tanki se bhi nahi ho sakti. 5 km wali call ko 10 litre chahiye aur sirf 2 bache hain, to ek baar bharna padta hai.

## Samasya samjho

- `f` tanki ka size hai aur shuruaat ka fuel bhi.
- `d[i]` ek taraf ki doorie hai, to trip `2 * d[i]` litre leta hai.
- Pass hui call se tanki me kuch nahi badalta.

> **Note:** Dono checks ka kram zaroori hai. Zyada door wali call ki wajah se tanki nahi bharni chahiye.

## Hal tak pahuncho

### Example 1: kam tanki aur door wali call

8 litre ki tanki aur 3, 7, 2 km ki calls lo. Pehla trip 6 leta hai aur 2 bachte hain. Doosre ko 14 chahiye, jo 8 se zyada hai, to wo pass hota hai aur tanki 2 par rehti hai. Teesre ko 4 chahiye, to wo 8 tak bharta hai aur 4 bachte hain.

**Kyun ye example?** Door wali call tab aati hai jab tanki kam hai, aur yahin galat kram wale checks pakde jaate hain.

### Brute force

Har call ke baad ka fuel list me rakhna bhi linear time me chalta hai, par list ki zaroorat nahi.

### Optimal

Teen numbers rakho. Har call par `need` nikaalo, yaani doorie ka dugna. Agar `need > f` hai to pass call gino. Warna agar `need` bache fuel se zyada hai to fuel ko `f` karo aur bharna gino. Phir `need` ghatao. `10^9` ka dugna 32 bit ki limit ke paas hai, isliye 64 bit lena safe hai.

## Code likho

Input padho, `tankLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ambulance-tank-log-for-village-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: fuel theek kaafi hone par bhi bharna, ya ye dekhne se pehle bharna ki call ho bhi sakti hai ya nahi.

**Simulation me rules likhe hue kram me lagao aur barabari wale cases haath se check karo.**
