**Udaharan 4: leap-year niyam.** Saal leap year hai agar 4 se bhaag ho aur 100 se nahi, **ya** agar 400 se bhaag ho. Code me:

```text
(year % 4 == 0 && year % 100 != 0) || year % 400 == 0
```

Slider 1900 jaanchta hai. Ye 4 se bhaag hota hai par 100 se bhi, isliye bracket false; 400 se bhaag nahi hota, isliye poora niyam false.

| Saal | `% 4 == 0` | `% 100 != 0` | bracket | `% 400 == 0` | leap |
|---|---|---|---|---|---|
| 2024 | true | true | true | false | true |
| 1900 | true | false | false | false | false |
| 2000 | true | false | false | true | true |
| 2023 | false | true | false | false | false |

Yahi 4 saal wo tests hain jo maayne rakhte hain: aam leap year, sadi jo nahi hai, sadi jo hai, aur aam saal.
