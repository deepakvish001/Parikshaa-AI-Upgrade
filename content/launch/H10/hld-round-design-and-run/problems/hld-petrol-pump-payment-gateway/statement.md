**Design a gateway that takes payments from petrol pumps and asks a slow bank to approve them: return its zones, servers, timeout and tries.** Write `plan(need)`. It returns `{"zones": z, "servers": s, "timeout_ms": t, "tries": k}`, or `None` when no design holds every need. `servers` is the number **in each zone**.

`need` is a dict. At the peak, `payments` payments a second arrive, and one worker looks after each:

- **Copy.** First the payment is copied from zone to zone, one after the other: `(z - 1) * copy_ms` ms.
- **Calls.** Then the bank is called. `answers` is a list of `[ms, percent]`, both rising: that percent of **all** calls is answered within `ms`. A call takes the `ms` of the first row that covers it. Rows with `ms` above `t` do not count: all calls not covered by the rows up to `t` are cut after `t` ms. Sample 1 shows it for `t = 500`.
- **Tries.** A cut call is made again after `gap_ms`, until `k` calls were made. Each call has the same chances. All carry the same payment number, so nobody is charged twice. With `q` the share of calls cut (0.1 for 10%), a payment needs `1 + q + ... + q^(k-1)` calls on average, and `q^k` of the payments fail.
- **Workers.** A worker is held during the copy and during every call, **not** during a gap. Payments a second times the mean held seconds is the number of busy workers. A server has `workers` workers.

Nothing is rounded. A design holds when all five are true:

- `paid`: at least `paid_of_10000` of 10,000 payments do not fail;
- `wait`: copy, `k` full timeouts and `k - 1` gaps together take at most `wait_ms`;
- `bank`: payments a second times mean calls is at most `bank_calls`;
- `workers`: **with one zone down**, at most 70% of the workers in the others are busy (with one zone this fails);
- `cost`: `z * (zone_price + s * server_price)` is at most `budget`.

Ranges: `zones` 1 to 4, `servers` 1 to 100, `tries` 1 to 5, `timeout_ms` 100 to 5000 in steps of 100. **Any design that holds is right.** You may call `simulate` and `report`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, `need.bank_calls`, and `answers` as rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ zones, servers, timeout_ms, tries }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`, and the `timeout_ms` of a `Design` is `timeoutMs`.
- For exact shares there is a class `Frac` in the program, with the sums a fraction needs. It stands below your function in Java and JavaScript, and at the top in C++.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<=` and `up` in C++.
