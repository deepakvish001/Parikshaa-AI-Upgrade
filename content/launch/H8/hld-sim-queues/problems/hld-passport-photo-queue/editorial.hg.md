## Samasya

**Poore din ke workers aur ek chhoti shift aise chuno ki koi photo zyada purani na ho, aur daam budget me rahe.**

```text
Input
2
{"arrivals": [20, 20, 90, 60, 20, 0], "per_worker": 10, "limit": 1, "shift": 2, "licences": 10, "worker_price": 60, "extra_price": 25, "budget": 245}
{"arrivals": [20, 20, 90, 60, 20, 0], "per_worker": 10, "limit": 1, "shift": 2, "licences": 6, "worker_price": 60, "extra_price": 25, "budget": 260}

Output
{"workers": 2, "extra": 5, "start": 2}
oldest:ok closing:ok licences:ok cost:ok
{"workers": 3, "extra": 3, "start": 2}
oldest:ok closing:ok licences:ok cost:ok
```

90 aur 60 photos ke rush ko 7 log chahiye, par sirf do slots ke liye. Isliye 2 poore din rehte hain aur 5 shift par aate hain.

## Samasya samjho

- Photo ruk sakti hai, bas umar limit paar karne se pehle nikal jaaye. Yaani queue kuch der khadi reh sakti hai.
- Aakhri slot me closing ki zaroorat umar se sakht hai: kuch bhi bachna nahi chahiye.
- Licences extra workers ko un slots me bhi ginte hain jinme wo maujood nahi hote.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design ke saath wahi din chalata hai.

## Hal tak pahuncho

### Example 1: queue kitni lambi ho sakti hai?

Maan lo slots 0, 1 aur 2 me 10, 40 aur 15 photos aayin, aur limit 1 hai. Slot 2 ke baad slots 1 aur 2 ki photos abhi reh sakti hain, kul 55. Queue me 56 hain to unme slot 0 ki ek photo zaroor hai, aur wo 2 slots purani hai.

**Kyun ye example?** Sabse purani pehle jaati hai, isliye sirf lambai se umar pata chal jaati hai. Photos ki list rakhni nahi padti.

### Brute force

Workers aur extra ke saare jode, saare 48 starts ke saath, 1,00,000 se zyada design hain, aur har ek ko poora din chalana padta hai.

### Optimal

Ek ek karke har start lo. Start tay ho to zyada log umar ko kabhi nahi bigaadte, isliye workers ki har ginti ke liye extra ki ek sabse chhoti ginti hai. Workers badhne par wo ginti kabhi nahi badhti. To workers ke saath upar jao aur extra ko girne do: ek start ke liye 3600 ke bajay zyada se zyada 120 runs. Is kinare ke har jode ka daam dekho, kyunki chhoti shift kabhi sasti hoti hai aur kabhi mehengi.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(slots² · (workers + extra)) hai aur extra space O(slots) hai.

Aam galti: Shift ko wahan rakhna jahan sabse zyada photos aati hain. Rush ko queue zyada lambi hone se pehle sambhalna hota hai, aur kitna hissa baad ke liye ruk sakta hai ye limit tay karti hai.

**Sabse purane message ki umar par nazar rakho, aur chhote rush ko chhoti shift se uthao.**
