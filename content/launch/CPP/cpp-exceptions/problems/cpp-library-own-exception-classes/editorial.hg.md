## Samasya

**Aisi exceptions kaise banayein jo numbers saath le jaayein aur standard handlers se bhi chalein?**

```text
Input   Output
2 3 4   lent 2
1 1 2   member 1 is over by 3 | extra 3
1 1 4   no member 5 | id 5
1 5 1   member 2 is over by 1 | extra 1
1 2 4   worst: member 1 is over by 3 | member 1
```

Doosri request se member 1 ke paas limit 3 ke muqable 6 books ho jaatin, isliye extra 3 hai. Anjaan 5 ko doosri class milti hai. Aakhri line bade extra wali rakhi hui copy dohrati hai.

## Samasya samjho

- Kaunsa handler object pakdega ye uski base classes par nirbhar hai.
- Exception object ki copy ke paas apne numbers aur message rehne chahiye.

> **Note:** `what()` pointer return karta hai, isliye text object ke andar rehna chahiye.

## Hal tak pahuncho

### Example 1: ek error, do handlers

Limit 5 aur member 4 ki 7 books ki request lo. Object 4 aur 2 aur text `member 4 is over by 2` rakhta hai. `LimitError` ka handler `extra()` print kar sakta hai. `runtime_error` ya `exception` ka handler sirf `what()` dekhta hai, aur use wahi text milta hai.

**Kyun ye example?** ek hi object class jaanne wale caller ke bhi kaam aata hai aur sirf standard base jaanne wale ke bhi.

### Brute force

int ya string throw karo. `std::exception` ka koi handler use nahi pakadta, sirf ek number aata hai, aur har catch wali jagah text dobara banana padta hai.

### Optimal

`LimitError` ke liye message initializer mein banao aur `runtime_error` ko do, jo use safe rakhta hai; do numbers members mein rakho. `NoMember` `exception` se derive hota hai, jo kuch nahi rakhta, isliye ek `string` member rakho aur `const char* what() const noexcept` override karo. `override` likhne se compiler galat signature ko mana kar deta hai.

## Code likho

Ek `LimitError` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `std::exception` se derived class mein `what()` override karna bhool jaana: tab handler default text print karta hai.

**Standard class se derive karo, aur `what()` par `override` likho.**
