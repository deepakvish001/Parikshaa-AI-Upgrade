## Samasya

**Har ride ek baar me ek paas ke driver ko do, aur wo mana kare ya chup rahe to aage badho.**

```text
Input           Output
9               5 1 offered 2
100 10 60       6 2 offered 1
at 0 1 40 0     8 2 nobody
at 0 2 110 10   15 1 offered 1
at 0 3 0 90     16 1 late 2
ask 5 1 100 0   17 1 taken 1
ask 6 2 100 0
no 8 1 2
yes 16 2 1
yes 17 1 1
```

Ride 1 ke sabse paas driver 2 hai par wo chup rehta hai, isliye 15 par offer khatam hota hai aur driver 1 ko milta hai. 16 ka yes us driver ka hai jiske paas ab offer nahi.

## Samasya samjho

- Offer ek vaada hai jiska ant hai: tab tak driver sirf isi ride ke liye ruka hai.
- Jagah ek aisi khabar hai jiski umar hoti hai. Band phone kuch nahi bhejta, ye bhi nahi ki wo band hai.
- Mana hone ke baad ride kisi naye ke paas jaati hai, wapas kabhi nahi.

> **Note:** Rider wala driver jagah bhejta rehta hai. Ride poori hone par wahi kaam aati hai.

## Hal tak pahuncho

### Example 1: do rides jo driver badalti hain

`wait` 5 hai, drivers 1 aur 2 paas hain, aur rides 1 aur 2 samay 3 par maangi jaati hain. Ride 1 driver 1 ke paas, ride 2 driver 2 ke paas, aur koi jawab nahi deta. 8 par dono offers khatam hote hain, aur tabhi searches hoti hain: ride 1 driver 2 leti hai, ride 2 driver 1.

**Kyun ye example?** Agar ride 2 ka offer khatam hone se pehle ride 1 search karti, to use koi nahi milta aur wo band ho jaati, jabki usi second me ek driver free tha.

### Brute force

Har search me har driver ko dekho. 5,000 drivers aur 10,000 searches me ye 50 million distances hain, zyadatar doosre shehron ke.

### Optimal

Drivers ko `reach` side ke squares me rakho aur jagah aane par driver ko sarkao. Ek search nau squares kholti hai. Ride ka khula offer ek entry hai, `ride -> driver`: yes ya no tabhi ginta hai jab usse mile, aur bas isi se late jawab nuksaan nahi karte. Offers ki list, bane hue second ke hisaab se, `tick` ko batati hai ki kya khatam hua.

## Code likho

Ek `Matcher` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(drivers in nine cells) per search hai aur extra space O(D + R) hai.

Aam galti: Driver ko yes ke baad hi engaged mark karna. Tab bheed me sabse paas ke auto ko ek saath kai offers milte hain, aur ek ko chhod kar saare riders bekaar intezaar karte hain.

**Dhoondho jagah se, par faisla ek khule offer se karo.**
