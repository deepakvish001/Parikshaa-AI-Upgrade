## Problem

**List every needed setting that is not filled in, before the program does any work.**

```text
Input
1
{"needed": [{"name": "lab_host"}, {"name": "db_host"}, {"name": "sms_sender", "when": "sms_on"}, {"name": "backup_folder"}], "settings": {"db_host": "10.7.0.4", "sms_on": false, "lab_host": ""}}

Output
["lab_host", "backup_folder"]
```

`lab_host` is empty and `backup_folder` is absent; `sms_sender` hangs on a switch that is off, so it is not counted.

## Understand The Problem

- Missing means absent, `null`, or a text of nothing but spaces.
- A switch is on only when its value is exactly `true`.
- The names come out in the order of `needed`, so the list reads like the install guide.

> **Note:** The real program then prints this list and ends with an error, so that whoever starts it cannot overlook it.

## Coming Up With The Solution

### Example 1: a clinic's card printer

Needed are `printer_name`, `card_width` and `logo_file` with the switch `logo_on`. The settings hold the name as three spaces, a width of 0 and `logo_on` true. The name is blank, so it is noted. The width 0 is filled in. The logo is needed and absent, so it is noted too.

**Why this example?** Blank, zero and a switch that is on: the three cases that get mixed up.

### Brute force

Work in two rounds. Collect the names that are filled in and the switches that are on, then filter the needed names. It is a good check of the first way and as fast.

### Optimal

Walk over `needed` once. Skip an entry whose switch is not `true`. Read its value with `get`, test it for `None` and for a blank text, and put the name on the list.

## Writing The Solution

Read the input, call `missing_settings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per install, n the entries of needed and the extra space is O(n).

Common mistake: Stopping with an error at the first gap. Mr. Murugesan then drives in once for every empty line.

**A gap found at six in the evening costs one minute; the same gap at two in the night costs a drive.**
