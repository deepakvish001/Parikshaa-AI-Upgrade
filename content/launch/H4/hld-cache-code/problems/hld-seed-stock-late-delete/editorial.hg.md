## Samasya

**Sabse paas ke us cache se padho jiski copy is server ki jaankari se purani na ho.**

```text
Input                  Output
13                     anu asks database
2 10                   anu 50 v1
stock 0 okra 50        bala 50 v1
read 1 anu 1 okra      chitra 50 v1
answer 2 anu           dev asks database
read 3 bala 2 okra     dev 45 v2
stock 4 okra 45        esha 50 v1
read 5 chitra 1 okra   farid 45 v2
message 6 1 okra 2
read 7 dev 1 okra
answer 8 dev
read 9 esha 2 okra
message 9 2 okra 2
read 10 farid 2 okra
```

Server 1 6 par version 2 ke baare me sunta hai aur phir kabhi 50 nahi dikhata. Server 2 9 par sunta hai; 4 se 9 ke beech wo out of date number dikhata hai, aur ye manzoor hai.

## Samasya samjho

- Message me version hota hai, isliye use compare kar sakte hain. Uske bina late message achhi copies bhi delete kar deta.
- Dekha hua version copies ke baad bhi zinda rehta hai. Uski sabse zyada zaroorat tab hai jab dono caches khaali hon.
- Kya old hai, ye har server apne liye tay karta hai. Doosre server ke liye wahi copy abhi bhi theek ho sakti hai.

> **Note:** Local life suraksha ka jaal hai. Message bahut late ho, tab bhi local copy `life` seconds ke baad khatam ho jaati hai.

## Hal tak pahuncho

### Example 1: ek copy jo wapas aa jaati hai

Do servers hain. Server 2 database se poochta hai aur version 1 paata hai, par jawab raaste me hai. Stock badalta hai, aur server 1 version 2 ke baare me sunta hai; shared cache khaali hai, to delete karne ko kuch nahi. Ab jawab server 2 par pahunchta hai, jisne suna nahi, aur wo version 1 ko shared cache me rakh deta hai. Server 1 padhta hai, version 1 paata hai, 2 ko jaanta hai, aur database se poochta hai.

**Kyun ye example?** Agar server 1 shared cache par bharosa karta, to uske customers naya number dekh kar phir purana dekhte.

### Brute force

Mila hua har version aur rakhi hui har copy likho, aur har read par notes me dhoondho. Sahi hai, par lambe din ke baad dheema.

### Optimal

Har seed ke liye ek number rakho aur har version ko ek helper se guzaro, jo use badhata hai aur batata hai ki copy old hai ya nahi. Tab teeno methods chhote hain: `read` paas se door jaata hai, `answer` sirf wahi rakhta hai jo old nahi, `message` sirf wahi delete karta hai jo old hai.

## Code likho

Ek `StockServer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(s) for s seeds on each server hai.

Aam galti: Message ko hukm samajhna, "abhi delete karo". Wo ek khabar hai, "version 2 aa chuka hai". Hukm poora karke bhula diya jaata hai, aur uske baad ka dheema jawab purana number wapas le aata hai.

**Aane ka samay nahi, versions compare karo, aur sabse bada yaad rakho.**
