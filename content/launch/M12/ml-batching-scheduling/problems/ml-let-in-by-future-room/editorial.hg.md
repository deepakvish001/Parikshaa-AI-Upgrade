## Samasya

**Pata karo ki queue ke aage se kitni requests andar aa sakti hain, bina kisi aage ke step mein memory limit paar kiye.**

```text
Input    Output
2        1 12 2
1 3 14   0 0 0
5 2
3 4
2 6
4 1
0 1 5
3 3
```

Pehli wait kar rahi request se step 2 mein peak 12 hota hai; doosri se 16 hota, 14 se upar, isliye ek andar aati hai.

## Samasya samjho

- Request apne aakhri step ke dauraan bhi apni memory rakhti hai.
- Limit ke barabar chalega.
- Queue sakht hai: jo pehli fit nahi hoti, wo peeche sabko rok deti hai.

> **Note:** Asli server ko pata nahi hota ki answer kitna lamba hoga. Wo `need` ki jagah sabse badi allowed length ya ek andaaza leta hai.

## Hal tak pahuncho

### Example 1: do chal rahi requests

Ek ke paas 2 hain aur 5 baaki, doosri ke paas 6 hain aur 1 baaki. Step 1: 3 + 7 = 10. Step 5: sirf pehli, 2 + 5 = 7. Peak 10 hai, aur steps 2 se 4 step 5 se neeche hain.

**Kyun ye example?** Isse dikhta hai ki sirf wahi steps matter karte hain jinme koi khatam hota hai.

### Brute force

Requests ko ek ek karke lo aur aage ka har step jodo. 60,000 requests aur 100,000 steps ke saath ye khatam hi nahi hota.

### Optimal

Jab tak koi nahi nikalta, memory sirf badhti hai, isliye peak us step mein hai jisme koi khatam hota hai. Bache tokens par ghatte order mein sort karo. j-vi ke khatam hone par pehli j andar hain aur unke paas unka running sum plus j guna wo step hai. Inme sabse bada peak hai. Ek aur request kisi step ko chhota nahi karti, isliye entries ki ginti ko aadha-aadha karke aakhri fit hone wali dhoondho.

## Code likho

Input padho, `let_in` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((k + q) log² (k + q)) hai aur extra space O(k + q) hai.

Aam galti: Sab requests ke final size jod dena. Jab lambi requests badi hoti hain tab tak chhoti kab ki ja chuki hoti hain, aur server aadha khaali rehta hai.

**Memory ka peak tab aata hai jab koi nikalne wala hota hai, isliye sirf endings check karo.**
