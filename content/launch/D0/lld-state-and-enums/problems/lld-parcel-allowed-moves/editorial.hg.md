## Samasya

**Parcel ka status sirf tay kiye hue moves par badle, aur baaki sab bina kisi nishaan ke mana ho.**

```text
Input                  Output
8                      yes
new saree              yes
move saree PICKED      yes
move saree HUB         HUB DELIVERED RETURNED
move saree OUT         yes
next saree             DELIVERED 4
move saree DELIVERED   yes
status saree
closed saree
```

BOOKED, PICKED, HUB, OUT aur DELIVERED chaar moves hain, aur har ek list mein hai. OUT se parcel HUB wapas ja sakta hai, DELIVERED ho sakta hai ya RETURNED, enum ke kram mein.

## Samasya samjho

- Constants ka kram sirf print karne ka kram hai. Wo niyam nahi hai: OUT se HUB wapas ja sakte hain, aur BOOKED se HUB nahi ja sakte.
- Mana hua move status aur ginti ko bilkul waisa hi chhodta hai.
- Parcel tab band hai jab table mein uski row khaali ho. Alag flag ki zaroorat nahi.

> **Note:** Statuses aur moves ki table state machine ka sabse seedha roop hai.

## Hal tak pahuncho

### Example 1: joote jinke liye ghar par koi nahi tha

BOOKED, PICKED, HUB, OUT: teen moves. Koi darwaza nahi kholta, to wapas HUB, aur phir OUT: paanch. Customer mana kar deta hai: RETURNED, chhe moves, aur parcel band.

**Kyun ye example?** Isme wo ek move hai jo peeche jaata hai, jise "baad wala allowed hai" jaisa har niyam galat karta hai.

### Brute force

`moveTo` mein `if` ki chain likho, `nextStatuses` mein doosri aur `isClosed` mein ek aur. Naya move allowed hua to teeno badalni hongi, aur ek zaroor chhoot jaayegi.

### Optimal

Moves ko ek baar likho, status se uske agle statuses ki list tak ki table mein. `moveTo` usme dekhta hai, `nextStatuses` ek row ki copy deta hai, `isClosed` poochta hai ki row khaali hai ya nahi. Table saare parcels ki ek hai, par status aur ginti har parcel ki apni.

```text
   Parcel ----------------------> «enum» Status
   - status, moves           1    BOOKED PICKED HUB OUT
   + moveTo(status)               DELIVERED RETURNED CANCELLED
   + nextStatuses(), isClosed()

   BOOKED --> PICKED --> HUB <--> OUT --> DELIVERED
      |                            |
      v                            v
   CANCELLED                    RETURNED
```

## Code likho

Ek `Parcel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) hai.

Aam galti: Table ki row hi return kar dena. Lene wala apni list khaali karta hai, aur uske baad kahin koi parcel pick nahi ho sakta. Copy return karo.

**Niyam ko ek baar data ki tarah likho, aur bahar uski copy do.**
