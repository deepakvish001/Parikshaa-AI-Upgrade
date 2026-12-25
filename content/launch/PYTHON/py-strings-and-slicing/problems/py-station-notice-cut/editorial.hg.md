## Samasya

**Notice ko pehle colon par label aur message mein kaise kaatein, aur message mein word kaise dhoondhein?**

```text
Input                     Output
2                         label=[TRAIN12]
TRAIN12:leaves at 10:45   message=[leaves at 10:45]
at                        at=7
platform changed          label=[]
form                      message=[platform changed]
                          at=4
```

Notice ek mein message `leaves at 10:45` apna colon rakhta hai, aur `at` uske index 7 se shuru hota hai. Notice do mein colon nahi hai, isliye label khaali hai aur `form` index 4 par hai.

## Samasya samjho

- Index message ke andar gina jaata hai, poore notice mein nahi.
- Word na mile to `-1`, aur bilkul shuru mein mile to `0`.

> **Note:** `0` bhi asli answer hai, isliye `find` ke result ko true ya false ki tarah kabhi mat jaancho.

## Hal tak pahuncho

### Example 1: parcel ka notice

`BAG:red bag:2` aur word `bag` lo. `partition(":")` deta hai `"BAG"`, `":"` aur `"red bag:2"`. Doosra colon message ke andar hi rehta hai. Message par `find("bag")` `r`, `e`, `d`, space ginta hai aur word ko index 4 par paata hai. Label wala capital `BAG` dekha hi nahi jaata.

**Kyun ye example?** isme do colons hain aur word label mein doosre case mein bhi hai.

### Brute force

Pehle colon tak har character dekho, wahan kaato, aur phir message ke har start par ek slice ko word se milao. 100 characters wale 1000 notices ke liye ye kaafi tez hai, par lines bahut hain aur index mein galti aasaan hai.

### Optimal

`partition` hamesha theek teen strings deta hai, isliye unpack karna kabhi fail nahi hota. Beech wali string batati hai ki colon tha ya nahi: wo khaali ho to poora text pehle hisse mein hai aur use message mein le jaana padta hai. Uske baad `message.find(word)` bina error ke pehla index ya `-1` deta hai.

## Code likho

Input padho, `read_notice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * m) per notice hai aur extra space O(n) hai.

Aam galti: ye maan lena ki colon na ho to `partition` label khaali chhodega; wo ulta karta hai aur pehla hissa bhar deta hai.

**`partition` ek hi baar kaatta hai aur `find` bina crash kiye jawab deta hai.**
