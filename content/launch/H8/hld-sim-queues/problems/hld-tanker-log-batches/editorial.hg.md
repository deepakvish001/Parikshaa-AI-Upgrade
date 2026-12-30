## Samasya

**Batch size, wait aur writers aise chuno ki logs samay par save hon, crash me kam khoye, aur writes itne kam hon ki paise de sako.**

```text
Input
2
{"hours": [[400, 10], [20, 14]], "fixed_ms": 10, "log_us": 1000, "limit_ms": 120, "max_lost": 30, "writer_price": 50, "write_price": 100, "budget": 132}
{"hours": [[400, 10], [20, 14]], "fixed_ms": 10, "log_us": 1000, "limit_ms": 60, "max_lost": 30, "writer_price": 50, "write_price": 100, "budget": 247}

Output
{"batch": 30, "wait_ms": 100, "writers": 1}
delay:ok lost:ok busy:ok cost:ok
{"batch": 15, "wait_ms": 35, "writers": 1}
delay:ok lost:ok busy:ok cost:ok
```

Rush me 30 logs 72.5 ms me jama hote hain, aur crash me isse zyada nahi kho sakte. Har second 20 logs hon to wait batch ko 100 ms baad 3 logs ke saath close karta hai.

## Samasya samjho

- Numbers ka ek hi joda poore din chalta hai. Rush me batch size se close hota hai, shaant ghante me wait time se.
- Har write ka ek fixed hissa hota hai, isliye chhote batches writers ko bekaar me busy rakhte hain.
- Batch ka pehla log sabse zyada rukta hai. Zaroorat me usi ki delay gini jaati hai.

> **Note:** Judge tumhare design ko hamare design se nahi milata. Wo tumhare design se wahi din guzaarta hai.

## Hal tak pahuncho

### Example 1: ek size, do ghante

Maan lo batch 50 logs par full hai. Har second 500 logs aayein to wo 98 ms me close hota hai. Har second 5 logs aayein to use 9800 ms chahiye. 400 ms ka wait ho to wo 3 logs ke saath close ho jaata hai.

**Kyun ye example?** Size rush ke liye sahi tha aur raat me bekaar. Akela 400 ms ka wait rush me 201 logs jama hone deta.

### Brute force

500 sizes, 5001 waits aur 100 writers milakar 25 crore design bante hain.

### Optimal

Size tay kar do. Lamba wait batch ko sirf bada kar sakta hai, yaani kam writes aur kam kaam, par zyada delay aur crash me zyada nuksaan. Isliye is size ka sabse achha wait wo sabse lamba wait hai jo har row me safe ho, aur aadha-aadha karne se wo mil jaata hai. Writers sabse busy row se ek bhaag me nikal aate hain. Phir saare 500 sizes milao, kyunki chhota size lamba wait de sakta hai: beech ke ghante me batch samay par bhar jaata hai aur use wait time ki zaroorat nahi rehti.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(batch · rows · log(wait_ms)) hai aur extra space O(rows) hai.

Aam galti: Rush ke liye tune karke wahin ruk jaana. Shaant ghanton me logs kam hain, par har log ka vaada wahi hai.

**Size busy ghante ko bachata hai, wait time shaant ghante ko, aur har bachaye gaye write ki keemat delay me chukani padti hai.**
