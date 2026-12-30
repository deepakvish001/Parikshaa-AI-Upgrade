**Choose one scaling rule for the complaint line of a power company. The same rule must hold on a normal day, on a festival day and on a day when a zone goes down.** Write `rule(need)`. It returns `{"target": p, "least": n, "hold": k}`, or `None` when no rule holds every need. The rule cannot know the day.

`need` is a dict. `days` has the calls of each 10-minute slot, for `"normal"`, `"festival"` and `"outage"`, with the same number of slots each. One server answers at most `per_server` calls in a slot.

Every day starts anew. In slot `i`, from 0, these steps happen, in this order:

1. **Fleet.** `fleet[i]` is the largest of these: `least`, and `want` of the last `hold + 1` slots, from `want[i - 1]` back to `want[i - 1 - hold]`. None exist before slot 0, so `fleet[0]` is `least`.
2. **Live servers.** `live` is `fleet[i]`. The fleet is spread over `zones` zones. Only on the outage day and only in slot `cut_at` a zone is down, the fullest: `live` is `fleet[i]` minus `fleet[i] / zones` rounded up. By the next slot the servers are replaced in the other zones.
3. **Calls.** The live servers answer up to `live * per_server` calls. All further calls of this slot are lost; nobody waits.
4. **Rule.** `want[i]` is the number of servers that this slot's calls would keep `target` percent busy: `calls * 100 / (target * per_server)`, rounded up. Lost calls count too.

A rule holds when all five are true:

- `normal`, `festival`, `outage`: the calls lost on that day are at most `lost_limit` of that day;
- `quota`: `fleet[i]` is at most `quota` in every slot of all three days. A larger fleet is not cut to `quota`: the rule fails;
- `cost`: the sum of `fleet[i]` over the **normal** day, times `price`, is at most `budget`.

Ranges: `target` 10 to 100, `least` 1 to 200, `hold` 0 to 8, whole numbers. That makes 163,800 rules: too many to try each. **Any rule that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.per_server`. `need.days` and `need.lost_limit` are maps: `need.days.get("outage")` in Java, `need.days.at("outage")` in C++. Return the rule as a `Design`, or `null` (Java) or `nullopt` (C++) when no rule holds.
- JavaScript: `need` is an object, and you read `need.days.outage`. Return `{ target, least, hold }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
