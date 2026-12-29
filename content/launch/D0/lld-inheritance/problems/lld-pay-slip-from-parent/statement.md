**Write the class `Employee` and its children `Manager` and `Salesperson`**, so that each child takes the parent's pay and adds one part of its own.

`Employee(basic)` has these methods. `basic` is the pay of a month and always a multiple of 30.

- `takeLeave(days)` adds unpaid leave days. All the days of an employee add up; more than 30 count as 30.
- `parts()` returns a list of the parts of the pay, in this order:
  - the basic part: `basic`, less a thirtieth (1/30) of it for each leave day,
  - the house part: 20 % of the basic part, rounded down.
- `pay()` returns the sum of all the parts.
- `slip()` returns a text: the parts joined by ` + `, then ` = ` and the pay, such as `3000 + 600 = 3600`.

The children have the same methods, and one more part at the end of the list:

- `Manager(basic, team)`: `500` for each of the `team` people.
- `Salesperson(basic, sales)`: 2 % of `sales`, rounded down.

`parts()` returns a **new list** each time: whoever gets it may change it, and nothing may change in the employee.

The program has its own `Director`, a child of your `Manager`. It adds a car part of `5000` after the manager's parts, and nothing else. Your `pay` and `slip` must be right for it too.

In Python the method is `take_leave`.
