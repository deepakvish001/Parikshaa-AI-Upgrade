A hospital keeps its waiting patients in one array, in the order they arrived. Every patient is an object `{ name, ward, urgency, age }`: `name` and `ward` are lowercase strings, `urgency` and `age` are numbers. Different counters want to see the same patients in different orders.

**Write the function `sortBy(patients, keys)`.** `keys` is an array of pairs `[field, direction]`, the direction being `"asc"` or `"desc"`. Return a **new array** with the same patient objects, ordered by the first pair; patients equal there are ordered by the second pair, and so on. Numbers are compared as numbers, strings in the usual `<` order. Patients equal in **every** given field stay in their arrival order, in `desc` directions too. With no pairs, the order is the arrival order.

**Do not change `patients`.** The program calls your function many times on the same array, and at the end it prints that array.
