**Example 4: is n prime?** `isPrime` starts true. The loop tries d from 2 to n − 1; the first d that divides n sets it false and breaks. For n = 35:

| d | 35 % d | isPrime after | action |
|---|---|---|---|
| start | – | true | – |
| 2 | 1 | true | go on |
| 3 | 2 | true | go on |
| 4 | 3 | true | go on |
| 5 | 0 | false | `break` |

It ran 4 of a possible 33 rounds (d = 2 to 34). The flag is false, so it prints `not prime`.

For a prime such as 13 no remainder is 0, the flag stays true, and `prime` is printed. Only after the loop do we know that **no** d divided n.
