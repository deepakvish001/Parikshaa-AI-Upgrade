**Write the class `Computer`**, whose one call `boot()` starts the parts of a computer in order and stops at the first part that fails.

These classes are given, above your part:

- `Power`: `turnOn()` returns true, or false when it fails; `turnOff()`.
- `Memory`: `check()` returns how many MB are good.
- `Disk`: `read(sector)` returns the name of the system stored there, or an empty text when there is none. Sector `0` is the main one, sector `1` the spare.
- `Cpu`: `run(system, mb)` returns true, or false when it fails; `halt()`.

You write `Computer(power, memory, disk, cpu, need)` with two methods. `boot()` returns one word:

1. The computer is running already: `already`, and no part is called.
2. `turnOn()` fails: `no-power`.
3. `check()` gives less than `need`: `no-memory`.
4. Read sector `0`; only if it is empty, read sector `1`. Both empty: `no-disk`.
5. `run` with the system found and the MB that `check()` gave. It fails: `no-run`.
6. Otherwise the computer is running: `ready`.

At a failure no later part is called. After `no-memory`, `no-disk` and `no-run`, call `turnOff()` once; after `no-power` do not. Parts may be repaired or changed between two boots, so **every boot asks all parts again**.

`shutDown()` of a running computer calls `halt()`, then `turnOff()`, and returns true. If it is not running: false, and no call. A part that breaks while the computer runs changes nothing until the next boot.

In Python: `turn_on`, `turn_off`, `shut_down`.
