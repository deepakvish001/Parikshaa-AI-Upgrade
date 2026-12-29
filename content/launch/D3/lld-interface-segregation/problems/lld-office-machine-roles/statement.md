**Rewrite the classes `SimplePrinter`, `CopyMachine` and `OfficeMachine`** so that each one has only the methods for work it can really do.

Today there is one wide interface, `Machine`: print, scan and fax. `SimplePrinter` can only print, yet it carries an empty scan and an empty fax. So everyone believes that it can do all three.

Three small interfaces are given, one method in each. All of them return a text:

- `CanPrint` has `printPage(page)`: returns `<name> printed <page>`.
- `CanScan` has `scanPage(page)`: returns `<name> scan <k> <page>`. Here `k` is 1 for the first scan of this machine, then 2, 3 and so on. Every machine counts its own scans.
- `CanFax` has `faxPage(page, number)`: returns `<name> sent <page> to <number>`.

The three classes, each made with its `name`:

- `SimplePrinter(name)` prints, and nothing else.
- `CopyMachine(name)` prints and scans, but has no fax. It is new: write it.
- `OfficeMachine(name)` prints, scans and faxes.

The program asks every machine **which of the three interfaces it has**. In JavaScript, which has no interfaces, it looks whether the method is there. An empty method, or one that throws an error, counts as "can do it" and is wrong.

You may remove `Machine`. In Python the methods are `print_page`, `scan_page` and `fax_page`.
