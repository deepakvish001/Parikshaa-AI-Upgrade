## Samasya

**Order ke steps ek jagah rakho, aur bhejne ke har raaste ko apna carrier banane do.**

```text
Input                Output
5                    6050
send road 2500 100   750
send water 3000 50   2350
send air 400 100     6050
spent road           1
orders water
```

Truck ke teen trips 2000 ke aur kaagaz milakar 6050 bante hain. Boat aur plane ko ek ek trip chahiye, isliye 750 aur 2350.

## Samasya samjho

- `send` pakka process hai: mana karo, banao, trips dohrao, likho.
- `createCarrier` badalne wala hissa hai, aur har order par ek baar call hota hai.
- `Plane` apna load yaad rakhta hai, kyunki daam uspar tika hai. `Truck` ko zaroorat nahi.

> **Note:** `send` ek template method hai, aur uske andar object banane wala step factory method. Dono aksar saath aate hain.

## Hal tak pahuncho

### Example 1: do gaon ke liye dawai

450 kg hawa se 10 km bhejo. Pehla trip 400 kg le jaata hai aur 150 aur 800 lagte hain, doosra 50 kg le jaata hai aur 150 aur 100 lagte hain. Kaagaz ke 50 milakar 1250.

**Kyun ye example?** Aakhri trip ka bacha hua saamaan dikhata hai ki `load` ko asli wazan kyun chahiye.

### Brute force

Same loop wali teen classes likho, ya ek loop jisme raaste ka `if` ho. Road, water aur air par output sahi hai. Program ke drone ko koi branch nahi milti, aur kaagaz ka daam badle to teen jagah badalna padta hai.

### Optimal

`send` aur dono counters base class mein hain. Uska ek hi sawaal hai, `createCarrier()`, aur uske baad sab kuch `Carrier` ke through hota hai. Subclass ek line ki hai. Daam aur size ke niyam carriers mein hain.

```text
  Dispatch (abstract)  ----- uses ----->  «interface» Carrier
  send(kg, km)                             capacity, load
  orders, spent                            travel, unload
  createCarrier()  <- left open             ^
     ^                                      |
     +-- RoadDispatch  ----- makes -----> Truck
     +-- WaterDispatch ----- makes -----> Boat
     +-- AirDispatch   ----- makes -----> Plane
     +-- DroneDispatch ----- makes -----> Drone
         (the program's)
```

## Code likho

Ek `Dispatch` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(kg / capacity) for an order hai aur extra space O(1) hai.

Aam galti: Carrier ko constructor mein banana ya pehla wala hi rakhna. Tab do orders ek object share karte hain, aur jo utarna reh gaya wo agle order mein chala jaata hai.

**Steps parent mein pakke karo aur hissa bachchon ko laane do.**
