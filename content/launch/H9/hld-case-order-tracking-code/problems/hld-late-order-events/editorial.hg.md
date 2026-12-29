## Samasya

**Order ka status aur refund us samay se batao jab baatein hui, us samay se nahi jab khabar aayi.**

```text
Input                        Output
13                           1 taken
100 30                       2 taken
event 5 1 7 placed 5         4 taken
event 9 2 7 accepted 8       order 7 accepted no 4
event 50 4 7 picked 48       3 taken
status 7                     4 repeat
event 60 3 7 cooked 20       order 7 picked no -
event 61 4 7 picked 48       5 taken
status 7                     order 7 delivered cold -
event 70 5 7 delivered 66    6 taken
status 7                     8 closed
event 165 6 7 cancelled 30   order 7 cancelled full 4 5
event 166 8 7 cancelled 15
status 7
```

Event 4 jaldi aa jaata hai aur tabhi gina jaata hai jab `cooked` pahunchta hai. 30 par dabaya gaya cancel ek second aur der karta to closed milta. Wo refund `cold` se `full` kar deta hai, aur 4 aur 5 refuse ho jaate hain.

## Samasya samjho

- Refuse aur closed alag hain: refuse hua event rakha jaata hai aur baad me gina ja sakta hai, closed wala liya hi nahi jaata.
- Kahani ka kram `at` se banta hai, `now` sirf ye tay karta hai ki order closed hai ya nahi.
- Jo order khatam nahi hua wo kabhi closed nahi hota, chahe kitna purana ho.

> **Note:** Wait ek sauda hai. Lamba ho to zyada der ki khabar aa paati hai, chhota ho to paise ka hisaab jaldi hota hai.

## Hal tak pahuncho

### Example 1: der se aaya cancel

`wait` 60 lo. Events `placed` 1, `accepted` 2, `cooked` 5 aur `picked` 9 liye gaye, isliye status `picked` hai. 20 par `at` 7 wala `cancelled` aata hai. Sort karne par wo 5 aur 9 ke beech khada hai aur `cooked` se ho sakta hai. Status `cancelled` ho jaata hai, refund `full`, aur `picked` ab refuse hai. 67 se order closed hai.

**Kyun ye example?** Aane ka kram kehta hai ki khaana pehle raaste me tha. Button dabne ka kram kehta hai ki customer samay par tha, aur refund usi ke hisaab se hona chahiye.

### Brute force

Saare events ki ek list rakho aur har agle step ke liye usme dhoondho. 2000 lines par ye chalta hai, par har sawaal baaki saare orders ke events bhi padhta hai.

### Optimal

Har order ke liye uske saare liye gaye events ki sorted list rakho. Ek helper us par chalta hai aur aakhri step, har step ka samay aur refuse hue ids lautata hai. `status` refund inhi samayon se nikaalta hai. `event` pehle jaana hua id chhodta hai, phir helper se poochta hai ki order closed hai ya nahi, aur tabhi event andar rakhta hai. Aur kuch rakha nahi jaata, isliye aane ka koi kram galat status nahi chhodta.

## Code likho

Ek `Orders` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(events of the order) per call hai aur extra space O(q) hai.

Aam galti: Sirf status rakhna aur har aane wale event par use aage badhana. Achhe network wale office me ye har test paas karta hai. Phir ek kitchen offline hota hai, `picked` `cooked` se pehle aata hai, hamesha ke liye refuse hota hai, aur order wahin atak jaata hai.

**Kya hua aur kab hua, ye rakho; status usi se nikaalo.**
