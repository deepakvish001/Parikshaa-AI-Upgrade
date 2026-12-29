## Samasya

**Fahrenheit probe ko aise interface se istemal karne layak banao jo Celsius bolta hai.**

```text
Input       Output
5           100
probe 212   yes
read        100
watch 99
check
read
```

Probe 212 °F dikhata hai, yaani 100 °C. Alarm usi `read()` se poochta hai aur 100 ko 99 se upar paata hai.

## Samasya samjho

- `Thermometer` wo hai jo baaki program chahta hai. `FahrenheitProbe` wo hai jo dukaan ke paas hai.
- `ProbeAdapter` dono ke beech khada hai. Wo probe ko rakhta hai aur khud ek `Thermometer` hai.
- Temperature sirf poochne ke waqt sach hota hai, isliye use kabhi store nahi karte.

> **Note:** Ye adapter pattern hai: call ki shakl badlo, uske peeche ki cheez nahi.

## Hal tak pahuncho

### Example 1: purane dial wala doodh ka tank

Dial 50 °F dikhata hai. `read()` 18 * 5 / 9 = 10 deta hai. Doodh garam hota hai aur dial 59 °F dikhata hai. Wahi adapter ab 27 * 5 / 9 = 15 deta hai. Kisi ne naya object nahi banaya.

**Kyun ye example?** Doosri reading dikhati hai ki adapter device ko rakhta hai, number ko nahi.

### Brute force

Alarm ko probe ke baare mein sikhao: class dekho aur wahin unit badlo. Display aur report ko wahi formula phir chahiye hoga, aur har naya device in sab ko kholega.

### Optimal

Formula ek hi jagah rakho, adapter ke `read()` ke andar. `HeatAlarm` ek `Thermometer` rakhta hai aur milata hai. Wo program ke meter ke saath chalta hai kyunki use probe ka pata hi nahi tha. Divide se pehle multiply karo, warna rounding degree kha jaati hai.

```text
   HeatAlarm ---------> «interface» Thermometer
   tooHot()                    read()
                              ^      ^
                              |      |
                    ProbeAdapter    CelsiusMeter (the program's)
                       |  holds one
                       v
                    FahrenheitProbe
                    readFahrenheit()
```

## Code likho

Ek `ProbeAdapter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a question hai aur extra space O(1) hai.

Aam galti: Constructor mein hi probe padh lena. Dikhne mein saaf lagta hai, aur phir alarm hamesha pehle minute ka temperature dekhta rehta hai.

**Adapter ye yaad rakhta hai ki kis se poochna hai, ye nahi ki jawab kya tha.**
