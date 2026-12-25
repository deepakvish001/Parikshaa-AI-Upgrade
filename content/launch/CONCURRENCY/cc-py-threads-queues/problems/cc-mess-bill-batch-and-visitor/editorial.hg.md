## Samasya

**Jab har charge apna lock leta hai, to charges ka poora batch ek saath kaise rahe?**

```text
Input            Output
2                50
1 50             60
2 30 3 10 20 5   80
                 85
                 115
                 115
```

Akela charge 50 deta hai. 10, 20 aur 5 ka batch bina rukawat 60, 80 aur 85 deta hai. Visitor ne beech mein pay kiya, par likha aakhir mein gaya: 115.

## Samasya samjho

- `charge` aur `charge_all` dono wahi balance badalte hain.
- Passbook ka order print hota hai, isliye batch ke beech mein ghusa charge dikh jaata hai.

> **Note:** saada `Lock` yaad nahi rakhta ki use kisne pakda hai.

## Hal tak pahuncho

### Example 1: do ka batch aur ek visitor

Batch 4 aur 6 hai, visitor 1 deta hai. `charge_all` lock leta hai. Wo `charge(4)` call karta hai, jo lock dobara lekar 4 likhta hai. Ab visitor lock maangta hai aur use rukna padta hai. `charge(6)` 10 likhta hai. Batch khatam hokar lock chhodta hai, aur tabhi visitor 11 likhta hai.

**Kyun ye example?** andar wala `charge` ghus saka kyunki wahi thread lock pehle se pakde tha.

### Brute force

`charge_all` mein saade lock ke andar `charge` call karne ke bajaye uska code dohrao. Chal jaata hai, par balance ka niyam do jagah ho jaata hai, aur statement `charge` call karne ko kehta hai.

### Optimal

Object ke liye ek `threading.RLock` rakho. `charge` use padhne aur likhne ke aas paas pakadta hai. `charge_all` use poore loop ke aas paas pakadta hai. Andar har `charge` use doosri baar leta hai; `RLock` ye ginta hai aur utne hi release ke baad free hota hai. Baaki threads tab tak rukte hain.

## Code likho

Ek `MessAccount` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total amounts) hai aur extra space O(1) hai.

Aam galti: `Lock` use karna, jisse batch khud ka wait karta hai; batch ko bina lock chhodna; ya batch ko doosra lock dena jise akela charge kabhi nahi maangta.

**Ek data, ek lock, aur apne methods ek doosre ko call karein to lock reentrant rakho.**
